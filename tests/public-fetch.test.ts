import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchPublicText, isPrivateOrReservedIp } from "@/server/public-fetch";

test("isPrivateOrReservedIp blocks internal ranges and unrecognised input", () => {
  for (const ip of [
    "127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1",
    "0.0.0.0", "224.0.0.1", "::1", "::", "fd00::1", "fe80::1", "::ffff:127.0.0.1",
    "::ffff:7f00:1", "not-an-ip",
  ]) assert.equal(isPrivateOrReservedIp(ip), true, ip);
  for (const ip of ["8.8.8.8", "1.1.1.1", "2606:4700:4700::1111"]) {
    assert.equal(isPrivateOrReservedIp(ip), false, ip);
  }
});

test("fetchPublicText refuses literal internal IPs and names that resolve to them", async () => {
  for (const url of [
    "http://127.0.0.1/", "http://[::1]/", "http://[::ffff:127.0.0.1]/",
    "http://169.254.169.254/latest/meta-data/",
    "http://localhost/", // goes through the socket's lookup, not the literal-IP check
  ]) await assert.rejects(fetchPublicText(url), { message: "blocked_target" }, url);
});

test("fetchPublicText only accepts http and https", async () => {
  await assert.rejects(fetchPublicText("ftp://example.com/"), { message: "invalid_url" });
});
