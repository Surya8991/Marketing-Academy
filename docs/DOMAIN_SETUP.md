# Domain setup — academy.suryalokesh.com

Checked on 15 December 2026. The homepage and a lesson use the .com canonical. The [sitemap](https://academy.suryalokesh.com/sitemap.xml) listed 1,713 URLs on this host. The [Google verification file](https://academy.suryalokesh.com/google305c91125e5a8d37.html) returned the expected content. Keep that file in `public/`. Search Console property status and sitemap submission require a separate check.

The following steps are a reference for future changes. Leave working DNS and Vercel settings in place. Confirm the DNS provider before making any future changes.

---

## 1. Vercel — add the domain

1. Vercel → your **Marketing-Academy** project → **Settings → Domains**.
2. Enter `academy.suryalokesh.com` → **Add**.
3. Vercel shows a **CNAME** record to create, with a target like
   `cname.vercel-dns.com`. **Copy the exact target Vercel shows** (use theirs, not
   the example here). It will say "Invalid Configuration" until step 2 propagates.

## 2. Hostinger — add the DNS record

> Precondition: `suryalokesh.com` must be using **Hostinger's nameservers**
> (e.g. `ns1.dns-parking.com` / `ns2.dns-parking.com`). If the domain is registered
> elsewhere, add this record at *that* provider's DNS instead. Check in
> hPanel → Domains → the domain → Nameservers.

1. hPanel → **Domains** → `suryalokesh.com` → **DNS / Nameservers → DNS Zone Editor**
   (or Hostinger → **Domains → DNS Zone**).
2. Review existing records for `academy` and verify the correct target before changing them.
3. If a record is needed, use the values from Vercel.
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
   | `NEXT_PUBLIC_SITE_URL` | `https://academy.suryalokesh.com` | **Production** |
2. **Redeploy.** `NEXT_PUBLIC_*` vars are inlined at **build time**, so the live site
   keeps the old URL until a fresh build runs. Trigger it: Vercel → **Deployments →
   ⋯ → Redeploy** (or push any commit to `main`). **This step is the #1 gotcha — adding
   the var without redeploying does nothing.**

---

## 4. After it's live — verify

- `https://academy.suryalokesh.com` loads over HTTPS (Vercel auto-issues the SSL cert
  once DNS resolves; wait for Vercel to show **"Valid Configuration"**).
- View page source → `<link rel="canonical">`, `og:url`, and `og:image` all show
  `academy.suryalokesh.com`.
- `https://academy.suryalokesh.com/sitemap.xml`, `/robots.txt`, `/llms.txt` all show the
  new domain.

## 5. Recommended follow-ups (optional)

- **Make it the primary domain:** in Vercel → Domains, set `academy.suryalokesh.com` as
  primary so the old `marketing-academy-roan.vercel.app` **308-redirects** to it (SEO
  consolidation — avoids duplicate indexing).
- **Google Search Console** — check whether the property is verified and whether `/sitemap.xml` has already been submitted before taking action.
- **GitHub Actions cron** — check `APP_URL` and the workflow fallback before changing the primary domain or redirects.

No change to `src/lib/site.ts` is needed — the hard-coded `marketing-academy-roan.vercel.app`
there is only the fallback used when `NEXT_PUBLIC_SITE_URL` is unset.
