# Domain setup — academy.suryalokesh.me

Point the subdomain `academy.suryalokesh.me` at the Vercel deployment.
**No code change is needed** — the app already reads the domain from the
`NEXT_PUBLIC_SITE_URL` env var (`src/lib/site.ts`, AGENTS.md Rule 83). App stays on
Vercel; Hostinger only manages DNS.

Do the steps in this order (1 → 2 → 3). Expect ~5–60 min for DNS/SSL to go live.

---

## 1. Vercel — add the domain

1. Vercel → your **Marketing-Academy** project → **Settings → Domains**.
2. Enter `academy.suryalokesh.me` → **Add**.
3. Vercel shows a **CNAME** record to create, with a target like
   `cname.vercel-dns.com`. **Copy the exact target Vercel shows** (use theirs, not
   the example here). It will say "Invalid Configuration" until step 2 propagates.

## 2. Hostinger — add the DNS record

> Precondition: `suryalokesh.me` must be using **Hostinger's nameservers**
> (e.g. `ns1.dns-parking.com` / `ns2.dns-parking.com`). If the domain is registered
> elsewhere, add this record at *that* provider's DNS instead. Check in
> hPanel → Domains → the domain → Nameservers.

1. hPanel → **Domains** → `suryalokesh.me` → **DNS / Nameservers → DNS Zone Editor**
   (or Hostinger → **Domains → DNS Zone**).
2. First delete any existing record whose **Name = `academy`** (A, CNAME, or parking),
   or it will conflict.
3. **Add new record:**
   | Field | Value |
   |---|---|
   | Type | **CNAME** |
   | Name / Host | `academy` |
   | Target / Points to | `cname.vercel-dns.com` *(paste the exact value from Vercel step 1.3)* |
   | TTL | leave default (3600 / 14400) |
4. **Save.** Do not also add an A record for `academy` — CNAME only.

## 3. Vercel — set the env var and redeploy

1. Vercel → project → **Settings → Environment Variables** → add:
   | Key | Value | Environment |
   |---|---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://academy.suryalokesh.me` | **Production** |
2. **Redeploy.** `NEXT_PUBLIC_*` vars are inlined at **build time**, so the live site
   keeps the old URL until a fresh build runs. Trigger it: Vercel → **Deployments →
   ⋯ → Redeploy** (or push any commit to `main`). **This step is the #1 gotcha — adding
   the var without redeploying does nothing.**

---

## 4. After it's live — verify

- `https://academy.suryalokesh.me` loads over HTTPS (Vercel auto-issues the SSL cert
  once DNS resolves; wait for Vercel to show **"Valid Configuration"**).
- View page source → `<link rel="canonical">`, `og:url`, and `og:image` all show
  `academy.suryalokesh.me`.
- `https://academy.suryalokesh.me/sitemap.xml`, `/robots.txt`, `/llms.txt` all show the
  new domain.

## 5. Recommended follow-ups (optional)

- **Make it the primary domain:** in Vercel → Domains, set `academy.suryalokesh.me` as
  primary so the old `marketing-academy-roan.vercel.app` **308-redirects** to it (SEO
  consolidation — avoids duplicate indexing).
- **Google Search Console:** add `academy.suryalokesh.me` as a new property and submit
  `/sitemap.xml`. (If the vercel.app URL was ever indexed, the redirect handles the move.)
- **GitHub Actions cron** (`.github/workflows/engagement-emails.yml`): if it targets a
  hard-coded deployment URL, update it to the new domain — the cron mail still fires on
  the old URL regardless, so this is cosmetic, not blocking.

No change to `src/lib/site.ts` is needed — the hard-coded `marketing-academy-roan.vercel.app`
there is only the fallback used when `NEXT_PUBLIC_SITE_URL` is unset.
