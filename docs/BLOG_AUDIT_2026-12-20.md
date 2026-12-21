# Blog audit: fact-check and quality issues (2026-12-20)

**Local follow-up, 21 December.** The [blog fixes](FIX_PLAN_2026-12-21.md) and all five narration tracks are on local main. The findings below describe the audit baseline. Verify the public copies after release.

Scope: the five articles in `src/content/blog/`. Two checks were run with the
claude-blog plugin (v2.4.1):

1. **Fact-check** (`blog-factcheck`): every cited source was fetched on
   2026-12-20 and each claim was matched against the page text.
2. **Quality analysis** (`blog-analyze`): the deterministic analyzer, then a
   manual review of what the analyzer could not see.

Nothing in the posts has been changed yet.

## Summary

| | Result |
|---|---|
| Load-bearing claims checked | 29 |
| Verified (exact match) | 20 |
| Paraphrase (supported, wording differs) | 8 |
| Unverified (source could not be fetched) | 1 |
| Not found / wrong | 0 |
| External sources | 14 unique, 13 fetched, 1 blocked (HTTP 403) |
| Internal links | 18 unique, all resolve |
| Posts needing a correction | 3 (minor wording, no false claims) |

**Verdict:** no fabricated or incorrect statistics. Every figure that was
checkable matches its source. The issues are small wording mismatches, one
source that blocks automated fetching, and quality gaps from the analysis.

---

## Part 1: Fact-check results

Score scale: 1.0 VERIFIED (exact), 0.7-0.9 PARAPHRASE, 0.3-0.6 WEAK,
0.0 NOT FOUND, N/A UNVERIFIED (could not fetch).

### 1. A 30-Day Marketing Learning Roadmap

`30-day-marketing-roadmap.mdx` · Claims: 4 · Verified 2 · Paraphrase 2

| # | Claim | Source | Score | Status | Evidence / note |
|---|---|---|---|---|---|
| 1 | The IES practice guide recommends spreading study over time | [IES WWC practice guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published) (T1) | 1.0 | VERIFIED | Recommendation 1: "Space learning over time." |
| 2 | …and recommends testing what you can recall | same | 0.8 | PARAPHRASE | Guide says "Use quizzing with active retrieval of information…". Meaning matches; phrase is the post's own. |
| 3 | 2026 classroom study: three practice sessions a week, tested three weeks after the last session; question practice helped on repeated questions | [PubMed 42803776](https://pubmed.ncbi.nlm.nih.gov/42803776/) (T1/T2, *Memory* 34(10), 2026) | 1.0 | VERIFIED | Abstract: "three, spaced learning practice sessions"; "Three weeks after the last LPS"; "retrieval practice effect was observed for repeated questions". Read via NCBI E-utilities (PubMed page shows a cookie wall). |
| 4 | …but no overall advantage on related new questions | same | 0.8 | PARAPHRASE | Abstract: "we did not observe a transfer effect on overall final test accuracy (related = new)". It also reports exploratory evidence of positive and negative transfer, which the post omits. |

**Issues**
- **Low:** Claim 4 is accurate but drops the paper's caveat that exploratory analyses
  found *both* positive and negative transfer. Optional: add "though exploratory
  analyses found mixed effects".
- **Info:** The IES guide was released September 2007. It is still the standard
  practice guide, but a reader may assume it is recent. Consider "the US Institute of
  Education Sciences' 2007 practice guide".

### 2. How to Build a Marketing Portfolio Without Experience

`marketing-portfolio-without-experience.mdx` · Claims: 4 · Verified 3 · Paraphrase 1

| # | Claim | Source | Score | Status | Evidence / note |
|---|---|---|---|---|---|
| 1 | OPM guide describes a hiring exercise where candidates perform tasks similar to the job | [OPM: Work Samples and Simulations](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/work-samples-and-simulations/) (T1) | 0.8 | PARAPHRASE | Page: work sample tests "require applicants to perform tasks or work activities that mirror the tasks employees perform on the job". Fetch tool summarised the tail of the page, so this quote is not verbatim-confirmed. |
| 2 | NACE published this in December 2026 | [NACE: The Entry-Level Edge](https://www.naceweb.org/talent-acquisition/trends-and-predictions/the-entry-level-edge-what-employers-want-to-see-on-student-resumes) (T2) | 1.0 | VERIFIED | "Date: December 2, 2026". |
| 3 | Findings from 311 respondents | same | 1.0 | VERIFIED | "Of the 311 total respondents…" (Job Outlook 2027 survey, Aug 6 – Sep 11, 2026). |
| 4 | Problem solving and written communication were among the skills employers looked for | same | 1.0 | VERIFIED | "…look for problem-solving skills, an ability to work in a team, a strong work ethic, and both written and verbal communication skills." |

**Issues:** none. Optional: name the survey ("NACE's Job Outlook 2027 survey") for a stronger citation.

### 3. How to Measure Your Brand's Visibility in AI Search

`measure-ai-search-visibility.mdx` · Claims: 6 · Verified 4 · Paraphrase 2

| # | Claim | Source | Score | Status | Evidence / note |
|---|---|---|---|---|---|
| 1 | On December 1, 2026, Google announced expanded Search Console reporting for generative AI features | [Google Search Central blog](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) (T1) | 1.0 | VERIFIED | Dated "Tuesday, December 1, 2026"; announces AI query groups/impression share and "adding clicks and average CTR to both reports". |
| 2 | "compare impressions and clicks" | same | 0.9 | PARAPHRASE | Correct. Note: impressions already existed; the update **added clicks and CTR**. |
| 3 | Bing's AI Performance report covers citations across supported Microsoft experiences | [Bing Webmaster blog](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) (T1) | 0.8 | PARAPHRASE | Page: shows how content appears "across Microsoft Copilot, AI-generated summaries in Bing, and select partner integrations". Also: it is a **public preview** (Feb 10, 2026). |
| 4 | It includes a sample of grounding queries, the phrases used to retrieve sources | same | 1.0 | VERIFIED | Grounding queries show "the key phrases the AI used when retrieving content"; "The data shown represents a sample". |
| 5 | July 2025 Pew analysis of browsing by 900 US adults | [Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) (T2) | 1.0 | VERIFIED | Dated 2025-07-22; 900 US adults, March 2025 browsing. |
| 6 | Only 1% of visits to results pages with an AI summary led to a click on a link inside the summary | same | 1.0 | VERIFIED | "This occurred in just 1% of all visits to pages with such a summary." |

The bike-shop numbers (24 observations, 37.5%, 25%, 11 of 24, 3 of 5) are labelled
illustrative and the arithmetic is correct.

**Issues**
- **Low:** Say the Bing report is in **public preview** and covers Copilot, Bing AI
  summaries and partner integrations. "Supported Microsoft experiences" is slightly
  narrower than the source.
- **Low:** Optional precision: "Google added clicks and CTR to its generative AI
  reports". The current sentence is not wrong.

### 4. How to Run a GEO Audit

`run-a-geo-audit.mdx` · Claims: 8 · Verified 7 · Paraphrase 1

| # | Claim | Source | Score | Status | Evidence / note |
|---|---|---|---|---|---|
| 1 | A page needs to be indexed and eligible to show a snippet for Google's generative AI features | [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (T1) | 1.0 | VERIFIED | "a page must be indexed and eligible to be shown in Google Search with a snippet". |
| 2 | Check the site's inclusion settings for generative AI features in Search Console | same | 1.0 | VERIFIED | "a site must be included in Search generative AI features in Search Console to be eligible". |
| 3 | Rich Results Test link | [Rich Results Test](https://search.google.com/test/rich-results) (T1) | 1.0 | VERIFIED | Resolves to the tool. |
| 4 | Structured data policies require marked-up details to reflect what readers can see | [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (T1) | 1.0 | VERIFIED | "Don't mark up content that is not visible to readers of the page." |
| 5 | GEO paper accepted at KDD 2024 | [arXiv 2311.09735](https://arxiv.org/abs/2311.09735) (T2) | 1.0 | VERIFIED | Comments: "Accepted to KDD 2024". |
| 6 | Visibility gains of up to 40%, varying by subject | same | 0.9 | PARAPHRASE | "GEO can boost visibility by up to 40%"; "efficacy… varies across domains". The paper says "domains", not "subjects". |
| 7 | Auditor strips scripts, styles and tags and keeps up to 8,000 characters; sends text to Google Gemini | Site code, `src/app/api/geo-audit/route.ts` | 1.0 | VERIFIED | `.replace(/<script…/)…slice(0, 8000)`; model `gemini-flash-lite-latest`. |
| 8 | Six score labels; up to ten attempts per minute per account | Site code + AGENTS.md Rule 44 | 1.0 | VERIFIED | `entity_coverage, citability, structured_data, direct_answers, brand_signals, content_depth`; 10/min per account. |

**Issues:** none material. Optional: "varying by domain" to match the paper.
**Watch:** claims 7–8 describe the site's own tool. If `route.ts` changes the cap,
model or rate limit, update this post (worth a test or a note in AGENTS.md).

### 5. What Zero-Click Search Means for Your Content Strategy

`zero-click-content-strategy.mdx` · Claims: 7 · Verified 4 · Paraphrase 2 · Unverified 1

| # | Claim | Source | Score | Status | Evidence / note |
|---|---|---|---|---|---|
| 1 | SparkToro's July 2024 analysis of Datos data: just under 60% of US Google searches ended without a click | [SparkToro 2024 zero-click study](https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/) (T2) | N/A | **UNVERIFIED** (could not fetch: HTTP 403) | SparkToro blocks automated fetches. The figure is widely reported as 58.5% (US), but that was **not** confirmed in this run. Needs a manual check in a browser. |
| 2 | Pew July 2025: click on a traditional result 8% of the time with an AI summary vs 15% without | [Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) (T2) | 1.0 | VERIFIED | "…clicked on a traditional search result link in 8% of all visits… (15% of visits)." |
| 3 | 68,879 unique searches from 900 US adults in March 2025 | same | 1.0 | VERIFIED | "68,879 unique Google searches"; browsing "March 1-31, 2025". |
| 4 | Researchers ran the searches again in April to identify which results had summaries | same | 0.8 | PARAPHRASE | Pew used "a third-party web scraping service to run the same search"; "collected April 7-17, 2025". |
| 5 | "92% … ended without a click" would miss clicks inside the summary | Derived from #2 and the 1% figure | 1.0 | VERIFIED | Correct reasoning (100 − 8 = 92; Pew separately reports 1% in-summary clicks). |
| 6 | Google defines CTR as clicks divided by impressions | [Search Console Help 7576553](https://support.google.com/webmasters/answer/7576553?hl=en) (T1) | 1.0 | VERIFIED | "The click count divided by the impression count." |
| 7 | Filtering guide: omitted anonymous queries and data limits can leave filtered counts short of the total | [Search Console Help 17011165](https://support.google.com/webmasters/answer/17011165?hl=en) (T1) | 0.8 | PARAPHRASE | "Filtering your data by query or URL can affect the report totals due to data truncation and the omission of anonymized queries." The page says "anonymized" and "can affect", not "short of". |

The print-shop figures (600 → 300 clicks, 10,000 impressions, 6% → 3% CTR) are
labelled fictional and the arithmetic is correct.

**Issues**
- **Medium:** Claim 1 (SparkToro) could not be fetched. Open the page in a browser,
  confirm the exact US figure (expected 58.5%) and that it covers the desktop and
  mobile web panel. Consider stating the number ("58.5%") instead of "just under 60%".
- **Low:** Claim 7: change "anonymous queries" to "anonymized queries" to match Google's
  term. "Short of the total" is a fair reading, but "can reduce the totals" matches the
  source more closely.
- **Info:** The 28-day comparison and the country/device/search-type filters are
  documented on 17011165 (comparison), not on 7576553. The links are fine as placed.

---

## Part 2: Quality analysis issues (`blog-analyze`)

The analyzer scored all five posts 47–56 ("Rewrite"), but those scores are
misleading for this site:

- It reads only YAML frontmatter, so it scored **title, meta description and author
  as 0**. All three exist in `export const postMeta`.
- It scans the MDX file only, so it missed the **Article, Person, Organization and
  BreadcrumbList JSON-LD, OG/Twitter tags, generated share image and canonical**
  that `src/app/blog/[slug]/page.tsx` renders.
- It counted linked statistics as "unsourced". As Part 1 shows, they are sourced inline.

Corrected for those, each post lands around **68–75 / 100**.

| Post | Analyzer | Corrected | Content | Readability (Flesch / grade) | Internal links |
|---|---|---|---|---|---|
| zero-click-content-strategy | 47 | ~68 | 20/30 | 68.7 / 7.4 | **2** |
| measure-ai-search-visibility | 50 | ~70 | 19/30 | 65.1 / 7.7 | 4 |
| 30-day-marketing-roadmap | 54 | ~74 | 24/30 | 67.6 / 7.4 | 5 |
| marketing-portfolio-without-experience | 55 | ~75 | 25/30 | 66.7 / 7.4 | 6 |
| run-a-geo-audit | 56 | ~75 | 24/30 | 63.5 / 8.1 | 5 |

### Real issues

| Priority | Issue | Posts | Fix |
|---|---|---|---|
| High | No summary box near the top (engagement 1–2/4) | All 5 (zero-click has a one-line bold takeaway) | Add a short "Key takeaways" `<Callout>` after the intro. |
| High | Thin internal linking | zero-click (2 links) | Link the GEO, CTR/SERP-features lessons and the AI Search Optimization track. |
| Medium | No diagrams or images in the body (images 1/3) | All 5; most useful in portfolio (before/after) and geo-audit (six scores) | Use `LessonFlow` / `VerticalFlow` or a simple comparison graphic. |
| Medium | No contact or editorial-policy page (trust 0–1/4) | Site-wide | Add a short "How we write and source" page linked from `/about` and the blog footer. |
| Low | One em dash (U+2014) | measure-ai-search-visibility ("four labels — correct…") | Replace with a colon. |
| Low | Analyzer "originality" 0 for two posts | measure-ai, zero-click | Tool limitation: it does not credit worked examples. No action needed. |

### What is already strong

- Readability is on target everywhere: Flesch 63–69, about US grade 7.4–8.1.
- Zero phrases from the style blocklist ("delve", "leverage", "in conclusion", etc.).
- Sources are primary (Google, Bing, Pew, NACE, IES, OPM, PubMed, arXiv) and dated in the text.
- Every fictional number is labelled as fictional or illustrative.
- All 18 internal links resolve.

---

## Action list

1. **Manually verify SparkToro** in a browser and state the exact figure (zero-click post).
2. Add a "Key takeaways" callout to all five posts.
3. Add 2–3 lesson links to the zero-click post.
4. Wording fixes: "anonymized queries" (zero-click); Bing "public preview" scope
   (measure-ai); em dash (measure-ai); optional "domains" (geo-audit); optional IES
   year and transfer caveat (roadmap).
5. Consider one diagram each for the portfolio and GEO-audit posts.
6. Site-wide: an editorial/sourcing policy page.
7. After any edit, update `updatedAt` in `postMeta` for substantive changes and run
   `npm test` (`tests/blog.test.ts`). Blog posts are excluded from
   `scripts/lesson-dates.mjs` (AGENTS.md Rule 87).

*Generated with claude-blog v2.4.1 (`blog-factcheck`, `blog-analyze`), with
claims checked manually against fetched sources and the site's code.*
