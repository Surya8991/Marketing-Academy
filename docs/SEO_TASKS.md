# SEO and app icons · 15 December 2026

The icon changes are local on `codex/ship-seo-icons`, based on `origin/main` at `e831edc`. They have no database or environment changes. The public site still needs the release and a follow-up check.

## Icon checklist

| Task | Local result |
| --- | --- |
| 1. Apple touch icon | Next.js links to the opaque 180×180 [Apple icon](../src/app/apple-icon.png) from the homepage and lesson pages. Use the URL in `rel="apple-touch-icon"`. The default path here is `/apple-icon.png`. |
| 2. Install icons | The [manifest](../public/manifest.json) declares [192×192](../public/icon-192.png) and [512×512](../public/icon-512.png) PNGs for general use and a separate [512×512 maskable icon](../public/icon-maskable-512.png). |
| 3. Theme and description | The manifest and HTML use `#4f46e5`. The launch background matches the default light page color `#fafaf8`. The description no longer advertises the old 308 lessons and 15 disciplines. |
| 4. Favicon | Next.js serves a [48×48 PNG](../src/app/icon.png) alongside the [SVG](../src/app/icon.svg). The existing `/favicon.ico` remains available. |

The PNGs use the Academy's SVG mark. For the maskable version, center the foreground at 68% scale on a solid, full-size background. Keep the whole chart inside the [minimum safe circle](https://web.dev/articles/maskable-icon) with radius 40% of the icon width. The outermost artwork measured 195.7 pixels from the center against a 204.8-pixel limit.

## Local verification and release checks

TypeScript, ESLint, all 104 tests and a production build passed on this branch. [Icon tests](../tests/app-icons.test.ts) check the PNG sizes, solid backgrounds and manifest entries.

In a fresh Chrome profile, the local production build loaded in light mode, activated its service worker and supplied a decoded install icon. Chrome reported no manifest or installability errors. All five PNGs returned HTTP 200 with the expected dimensions. [Lighthouse has deprecated its PWA audits](https://developer.chrome.com/docs/lighthouse/pwa/maskable-icon-audit).

After deployment, repeat these checks on [the production homepage](https://academy.suryalokesh.com/).

1. Follow the Apple icon and both favicon links in the rendered head. Check that the PNGs load and the SVG is still available.
2. Open [the manifest](https://academy.suryalokesh.com/manifest.json) and fetch each of its three icons. Check for HTTP 200 and `image/png` with the dimensions listed above.
3. In Chrome DevTools, open **Application → Manifest** and inspect installability and the maskable icon's minimum safe area. Check **Service Workers** for an active registration. An actual iOS or Android home-screen install remains untested.

## Production and owner follow-up

The live domain audit found the homepage canonical, sharing image, robots and all 1,713 sitemap URLs on `academy.suryalokesh.com`. The existing SVG, ICO, manifest, sharing image, feed, llms.txt, Google verification file and lesson author byline were present. The live homepage includes service worker registration code and `/sw.js` returned 200. Registration state depends on the browser profile.

5. **Redirect verified.** The old `marketing-academy-roan.vercel.app` homepage and a sample lesson returned HTTP 308 to the new domain. The lesson preserved its path and query. No Vercel change was needed for this check.
6. **Search Console remains unverified.** The owner can check [the sitemap](https://academy.suryalokesh.com/sitemap.xml) under the verified property and submit it if absent.
7. **Author profile pending.** Add the owner's confirmed LinkedIn URL to [the author record](../src/lib/author.ts) when available.

## Earlier backlog items

8. The November count of 369 lessons used a different check. The [December audit](LESSON_AUDIT.md) found a rendered external link or linked case-study source in all 642 canonical lessons. That measures link coverage. Individual claims still need editorial review.
9. [Improvement plan item 6c](IMPROVEMENT_PLAN.md) is complete. Glossary snippets respect word boundaries and interior pages have page-specific sharing metadata.
