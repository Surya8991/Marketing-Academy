import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";

const MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2MB cap on upstream response body
const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 10_000; // per hop, body included

const ERROR_CODES = [
  "invalid_url",
  "blocked_target",
  "too_many_redirects",
  "response_too_large",
  "too_little_text",
  "fetch_failed",
];

/**
 * Blocks loopback/private/link-local/reserved ranges, including the cloud metadata
 * endpoint (169.254.169.254, covered by the 169.254.0.0/16 check) and IPv6 loopback/
 * ULA/link-local. IPv4-mapped IPv6 addresses are re-checked as IPv4 when the tail is
 * dotted; the hex form (::ffff:7f00:1, what the URL parser produces) is always blocked.
 */
export function isPrivateOrReservedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    if (a === 127) return true; // loopback
    if (a === 10) return true; // RFC1918 private
    if (a === 172 && b >= 16 && b <= 31) return true; // RFC1918 private
    if (a === 192 && b === 168) return true; // RFC1918 private
    if (a === 169 && b === 254) return true; // link-local, incl. cloud metadata (169.254.169.254)
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a === 0) return true; // "this" network
    if (a >= 224) return true; // multicast/reserved
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === "::1" || lower === "::") return true; // loopback / unspecified
    if (lower.startsWith("fc") || lower.startsWith("fd")) return true; // fc00::/7 ULA
    if (/^fe[89ab]/.test(lower)) return true; // fe80::/10 link-local
    // A hex tail is not a valid IPv4 string, so it falls through to the final `true`.
    if (lower.startsWith("::ffff:")) return isPrivateOrReservedIp(lower.slice(7));
    return false;
  }
  return true; // unrecognized format, reject conservatively
}

/** Validates the DNS answer and hands those same records to the socket, so a second,
 *  different answer (DNS rebinding) can never be the one connected to. */
const publicLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { all: true, verbatim: true }, (err, records) => {
    if (err) return callback(err, []);
    if (records.length === 0) return callback(new Error("fetch_failed"), []);
    if (records.some((r) => isPrivateOrReservedIp(r.address))) {
      return callback(new Error("blocked_target"), []);
    }
    if (options.all) return callback(null, records);
    callback(null, records[0].address, records[0].family);
  });
};

function requestPublic(url: URL): Promise<http.IncomingMessage> {
  // Node connects to literal IPs without calling `lookup`, so check them here.
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(host) && isPrivateOrReservedIp(host)) throw new Error("blocked_target");

  return new Promise((resolve, reject) => {
    (url.protocol === "https:" ? https : http)
      .request(
        url,
        {
          // No shared agent: a pooled socket would skip publicLookup.
          agent: false,
          lookup: publicLookup,
          headers: { "User-Agent": "GEO-Auditor/1.0 (marketing-academy.vercel.app)" },
          signal: AbortSignal.timeout(TIMEOUT_MS),
        },
        resolve,
      )
      .on("error", reject)
      .end();
  });
}

async function readCapped(res: http.IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let received = 0;
  for await (const chunk of res) {
    received += chunk.length;
    if (received > MAX_RESPONSE_BYTES) throw new Error("response_too_large"); // also destroys res
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function parseHttpUrl(url: string, base?: string): URL {
  if (!URL.canParse(url, base)) throw new Error("invalid_url");
  const parsed = new URL(url, base);
  if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("invalid_url");
  return parsed;
}

async function fetchText(startUrl: string): Promise<string> {
  let url = parseHttpUrl(startUrl);

  // Redirects are followed by hand so every hop goes through the same checks.
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const res = await requestPublic(url);
    const status = res.statusCode ?? 0;

    if (status >= 300 && status < 400) {
      const { location } = res.headers;
      res.resume();
      if (!location) throw new Error("fetch_failed");
      url = parseHttpUrl(location, url.href);
      continue;
    }

    if (status < 200 || status >= 300) {
      res.destroy();
      throw new Error("fetch_failed");
    }

    const text = (await readCapped(res))
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim()
      .slice(0, 8000);

    if (text.length < 100) throw new Error("too_little_text");
    return text;
  }

  throw new Error("too_many_redirects");
}

/** Fetches a user-supplied public page as plain text. Every rejection's `message` is one
 *  of ERROR_CODES, so callers can return it to the client without leaking internals. */
export async function fetchPublicText(startUrl: string): Promise<string> {
  try {
    return await fetchText(startUrl);
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "";
    throw new Error(ERROR_CODES.includes(message) ? message : "fetch_failed", { cause });
  }
}
