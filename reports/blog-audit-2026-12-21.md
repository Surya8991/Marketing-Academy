# Marketing Academy content audit

**Historical snapshot.** The 22 flagged reports have since been reviewed. See the [fix plan](../docs/FIX_PLAN_2026-12-21.md) and [evidence follow-up](../docs/fact-check/rechecks/README.md) for current local results.

21 December 2026 · Claude Blog 2.4.1 · Local merge 09aabd1 with restored narration edits

[Browse the 647 pages](blog-audit-2026-12-21.html) · [Download the review queue](blog-audit-2026-12-21.csv) · [Inspect per-page evidence](blog-audit-2026-12-21.json)

**Keep the [existing fix plan](../docs/FIX_PLAN_2026-12-21.md). Start by verifying the 22 lesson reports with unresolved flags.** Some recommendations in those reports would remove supported statements. The local branch already contains most planned blog fixes. All five public posts still showed the earlier versions when checked.

## What to do first

1. **Verify the highest-risk claims.** Start with UGC, RAG, Product Marketing 101 and the definition of zero-click search. Check corresponding quiz explanations, resource notes and project text. Record each decision in the [follow-up log](../docs/fact-check/fixes-gemini-01.md). Keep the quiz answer positions unchanged.
2. **Prepare the existing edits for release.** Refresh the three dates below, resolve stale narration, and confirm the intended canonical host at build time. After a separately authorized release, compare a post, a lesson and the sitemap with the local revisions. No deployment or indexing request was made.
3. **Continue the original queue.** Review the 111 outstanding Tier 1 lessons first. Then work through 67 Tier 2 and 369 Tier 3 lessons. Use the [December Search Console review](../docs/SEARCH_CONSOLE_REVIEW_2026-12-20.md) as historical prioritization only. Update that ranking when fresh data exists.
4. **Improve navigation and snippets.** Review 25 titles ending in an ellipsis and the 117 lessons with no incoming body link. Every such lesson has three suggested source pages in the queue. Choose a passage where the destination answers the next question.
5. **Add teaching aids selectively.** Prioritize unanswered learner questions, real sourced outcomes and practical examples. Adding 592 FAQ sections before fact-checking could repeat incorrect claims. Publish a short sourcing and corrections policy that states exactly which checks have been completed.

## What Claude Blog scored

| Group | Pages | Average /100 | 90+ | 70–89 | 50–69 | Under 50 |
|---|---:|---:|---:|---:|---:|---:|
| Blog | 5 | 79.4 | 0 | 5 | 0 | 0 |
| Lessons | 642 | 68.7 | 0 | 245 | 397 | 0 |

These are editorial screening scores. They do not measure search position, learning outcomes or factual accuracy. The [earlier baseline](../docs/SITE_CONTENT_IMPROVEMENT_PLAN_2026-12-20.md) and the raw MDX pass miss parts of the page that Next.js supplies. The fresh raw averages were 55.4 for posts and 45.0 for lessons. The higher rendered scores measure a different input, so do not interpret the difference as progress over time.

### All five posts, lowest score first

| Article | Total | Content /30 | SEO /25 | Trust /15 | Technical /15 | AI /15 | Body links in / out | External URLs |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|[How to Measure Your Brand’s Visibility in AI Search](../src/content/blog/measure-ai-search-visibility.mdx)|77|21|25|11|11|9|2 / 4|3|
|[What Zero-Click Search Means for Your Content Strategy](../src/content/blog/zero-click-content-strategy.mdx)|77|22|25|9|11|10|2 / 6|4|
|[How to Build a Marketing Portfolio Without Experience](../src/content/blog/marketing-portfolio-without-experience.mdx)|80|26|25|9|11|9|2 / 6|2|
|[A 30-Day Marketing Learning Roadmap](../src/content/blog/30-day-marketing-roadmap.mdx)|81|27|25|9|11|9|2 / 5|2|
|[How to Run a GEO Audit](../src/content/blog/run-a-geo-audit.mdx)|82|26|25|10|11|10|2 / 5|4|

The five articles already have an identifiable task and a worked example. All five earn full marks on the analyzer’s SEO checks. Its repeated “no entity definitions” warning is too broad. The visibility post explicitly distinguishes mentions, citations, recommendations and accuracy.

| Next improvement | Suggested edit | Refresh priority |
|---|---|---|
|[How to Measure Your Brand’s Visibility in AI Search](https://academy.suryalokesh.com/blog/measure-ai-search-visibility)|Show one completed spreadsheet row with the exact prompt, linked source, mention, citation, recommendation and policy verdict. Include a cited answer that wrongly promises delivery.|Medium · light|
|[What Zero-Click Search Means for Your Content Strategy](https://academy.suryalokesh.com/blog/zero-click-content-strategy)|Show quote requests per 100 clicks beside the counts for artwork preparation (7.5 → 4.17). State why the small sample cannot isolate a cause. Keep the 2024 study dated.|Medium · light|
|[How to Build a Marketing Portfolio Without Experience](https://academy.suryalokesh.com/blog/marketing-portfolio-without-experience)|Keep the deliberate mistake in the first comparison. Add the corrected pottery headline, supporting line and button together after the reveal so a skimming applicant copies the verified version.|Low · light|
|[A 30-Day Marketing Learning Roadmap](https://academy.suryalokesh.com/blog/30-day-marketing-roadmap)|Add a worked one-page handover after day 29. Show 60 visitors → 12 bookings → 9 attendees → 7 new readers, then ask which change addresses the five-person gap.|Low · light|
|[How to Run a GEO Audit](https://academy.suryalokesh.com/blog/run-a-geo-audit)|Close the Room B example with a before-and-after retest row. Separate the verified two-hour price from the still-unknown availability. Link directly to the visibility exercise.|Medium · light|

The local posts all carry December 21 modification dates, zero days old on this audit date. The public GEO article showed December 16 and the other four showed December 14. These dates alone do not indicate decay.

**Possible topic overlap.** Keep the AI visibility article focused on conducting a 24-answer experiment and the [metrics lesson](../src/content/seo/ai-search-visibility-metrics.mdx) on designing a measurement system. Keep the zero-click article focused on choosing a page to improve, and its lesson on how searches end. The [portfolio lesson](../src/content/marketing-leadership/marketing-portfolio.mdx) can cover a collection of work while the post teaches one sample. No merge or redirect is justified by topic similarity alone. The [prior duplicate review](../docs/LESSON_DUPLICATE_REVISIONS_2026-12-17.md) already distinguishes 32 lesson pairs.

## Check the evidence before editing

| Lesson | Finding and decision |
|---|---|
| [User-generated content](../src/content/social/ugc.mdx#L48) | $4 gross value per $1 spent is a 4× return multiple. Subtracting the $1 cost yields 300% net ROI. Define “value” before assigning an ROI. The shift from 4.27× to 6.73× is about 57.6% using the displayed numbers. Verify the original series, which also appears in [the quiz](../src/lib/quizzes.ts#L16501). The [saved report](../docs/fact-check/gemini/social__ugc.md) has 15 flags, but [inBeat](https://inbeat.agency/blog/ugc-statistics) does discuss 79% purchase influence. Check the original survey before removing that claim. |
| [RAG for marketers](../src/content/ai-marketing/rag-for-marketers.mdx#L48) | The [saved report](../docs/fact-check/gemini/ai-marketing__rag-for-marketers.md) missed a passage in [Vectara](https://www.vectara.com/blog/top-enterprise-rag-predictions) that says “30-60% of their use cases.” Attribute this as a vendor estimate. The separate [CodersLab citation](https://coderslab.io/blog/47-ai-adoption-statistics-that-define-enterprise-technology-in-2026/) describes productivity and organizational effort. I could not substantiate the 70% vector-database adoption claim there. Replace its source or remove the number. |
| [Zero-click search](../src/content/seo/zero-click-search.mdx#L12) | Plan A4 can be closed for the 2024 figures. [SparkToro and Datos](https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/) report 58.5% US and 59.7% EU. The study measures searches “without clicking on any of the results presented.” The lesson narrows this to a satisfied user and later describes open-web clicks. Include abandonment and a new query. Keep the 2024 Datos and later Similarweb panels separate. The blog already handles the distinction well. |
| [Field marketing](../src/content/events-experiential/field-marketing.mdx#L15) | Reject two suggested deletions in the [saved review](../docs/fact-check/gemini/events-experiential__field-marketing.md). [Vendelux findings 27 and 29](https://vendelux.com/event-marketing/event-marketing-statistics) explicitly list the 72% faster-close survey response and 40% opportunity-to-close figure. Retain both with context and identify the underlying sample. Verify roadshow cost and return assumptions separately. |
| [Product Marketing 101](../src/content/product-marketing/pmm-101.mdx) | The [saved report](../docs/fact-check/gemini/product-marketing__pmm-101.md) flags four citation rows and a generic Freshworks hub. Reopen the sources and cite the specific study before repeating the benchmark. Those URL failures were not independently retested here. |
| [Internal linking](../src/content/seo/internal-linking.mdx) | The [saved report](../docs/fact-check/gemini/seo__internal-linking.md) identifies five unlinked claims. Start with the quoted advice, organic visibility percentages and HubSpot traffic estimate. Require dates and source passages. |

### Reconcile the 642 lessons

| Review state | Count | What it means |
|---|---:|---|
| Pilot with log | 60 | [Pilot summary](../docs/fact-check/PILOT_SUMMARY.md) records 241 problems addressed and 75 weak or inaccessible claims across 41 lessons. Revisit manual checks. The sample was selected for risk. |
| Follow-up with log | 4 | [First follow-up log](../docs/fact-check/fixes-gemini-01.md) records three edited lessons and one with no issue found. |
| Reports with flags and no matching follow-up log | 22 | 125 flagged table rows before independent review. They include inaccessible sources and false positives. |
| Reports without flagged rows or a matching follow-up log | 9 | Check scope before closing. Some reports examine only one claim. |
| Awaiting this review cycle | 547 | [Queue](../docs/fact-check/QUEUE.md) has 582 entries, 35 checked. Each checked row maps to a saved report. |

The older “582 remaining” describes the starting queue. A checked box records a report, not proof that every fix landed. No findings here supersede the original case evidence.

### What changed in the plan

| Work | Current evidence | Decision |
|---|---|---|
| A · Search Console | [December export](../docs/SEARCH_CONSOLE_REVIEW_2026-12-20.md) predates the latest changes. A5 lists January 25, 2026 before the baseline. | Verify current indexing and validation status. January 25, **2027** is the likely intended follow-up date. |
| B · Posts | Local HTML contains five takeaways boxes, two diagrams and six internal links in the zero-click article. The diagrams show processes. | Keep the changes. The portfolio comparison remains a table. No live article contained the new box. |
| C · Crawl and discovery | Each post receives two lesson-body links locally. Live canonicals on the five posts and the sampled lesson use the custom domain. The local [fallback](../src/lib/site.ts) uses the old Vercel host. | Check the release build origin. Keep local and live results separate. |
| D · Search titles | [264 search overrides](../src/lib/lesson-seo.ts) are present. Local titles and descriptions are unique. 25 titles end mid-thought, including [Conversational Copy](../src/content/copywriting/conversational-copy.mdx). | Finish those titles in the search override table. The sampled live keyword research title is still the earlier version. |
| E · FAQ | 50 lessons render FAQPage data with four questions each. 592 lack it. | Add genuine questions after verification. |
| F · Evidence | All lessons have at least one external anchor in the rendered teaching body. 513 have one or more numeric passages to inspect, 368 have at least three. | Inspect nearby citations and distinguish illustrative numbers. 3,045 flagged passages are leads, not errors. |
| G · Examples | 386 have an InAction component. 256 lack one. 184 have no visible year from 2025 onward in the screened text. | Check the 22 time-sensitive candidates in email, paid ads, SEO and AI first. A missing component does not establish a missing example. |

**Release checks.** A read-only comparison using the [date generator’s rules](../scripts/lesson-dates.mjs) identifies three dates behind the December 21 edits in commit fa4132f. Refresh [email unsubscribe](../src/content/legal-compliance/email-unsubscribe-mechanics-law.mdx), [FTC advertising](../src/content/legal-compliance/ftc-advertising-law.mdx) and [Cialdini](../src/content/psychology/cialdini-6-principles.mdx). The public sitemap has older dates for 67 lessons and five posts compared with local metadata. This does not by itself prove a content difference on every URL.

**Narration.** All five local blog players are hidden. Of nine local lesson recordings, the four hidden ones are What Is Marketing, Core Web Vitals, Keyword Research and On-Page SEO. Update the generator for new markup, regenerate affected recordings after the text settles and rerun the audio test. Do not bypass the source-hash check.

## Lesson priorities by category

| Category | Lessons | Mean | Open reports with flags | Awaiting review | No body links in | Clipped titles | Fast-changing topics to check | No FAQ | No InAction |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|affiliate-marketing|28|65.7|0|22|9|2|0|28|28|
|ai-marketing|36|69.2|2|34|9|0|1|33|0|
|analytics|36|70.6|0|33|5|1|0|33|21|
|brand-strategy|28|69.5|1|25|2|0|0|25|14|
|content|29|69.2|0|25|7|0|0|27|17|
|copywriting|28|69.4|1|24|4|2|0|25|13|
|cro|28|71.0|0|27|3|0|0|25|13|
|email|33|70.5|0|29|4|1|14|30|18|
|events-experiential|28|65.4|4|17|6|2|0|28|20|
|fundamentals|27|67.4|1|21|1|1|0|24|4|
|growth|30|67.4|0|27|3|0|0|27|2|
|legal-compliance|28|69.8|1|23|6|2|0|28|28|
|marketing-leadership|28|66.5|2|25|6|2|0|28|28|
|mental-models|29|68.8|0|28|9|2|0|26|19|
|paid-ads|33|68.6|0|25|6|0|6|30|1|
|pr-communications|28|66.2|1|27|9|5|0|25|14|
|product-marketing|28|67.2|2|25|3|1|0|25|0|
|psychology|29|68.3|4|21|3|2|0|26|15|
|seo|38|71.7|1|32|2|0|1|35|1|
|social|31|68.7|2|29|7|2|0|28|0|
|tools|39|69.7|0|28|13|0|0|36|0|

## Scope and limits

- The [original blog review](../docs/BLOG_AUDIT_2026-12-20.md) recorded 29 checked claims. This pass used the installed analyzer twice across 647 local MDX files and matching production-build article extracts. All parsed. It also compared the prior reports, rechecked selected public sources and inspected the [live sitemap](https://academy.suryalokesh.com/sitemap.xml), [robots](https://academy.suryalokesh.com/robots.txt), [llms.txt](https://academy.suryalokesh.com/llms.txt), blog index, all five posts and [one lesson](https://academy.suryalokesh.com/learn/seo/keyword-research). These ten public requests returned HTTP 200. No claims are made about current Search Console coverage, rankings, Core Web Vitals, analytics or actual AI citations.
- Article extracts retain the page head, H1, article and structured data. Navigation, resource widgets, code, SVG and buttons are excluded. Local checks found one H1 per page, distinct titles and descriptions, Article and BreadcrumbList records, nested Person and Organization, no page-level noindex and 642 lesson quiz records. The local canonical paths match the expected paths. Local structured dates agree with the local sitemap. All 647 paths are in both sitemaps. No translated alternates were detected. No missing alt attributes were detected on retained image elements. These checks do not certify accessibility or rich-result eligibility.
- The public wildcard crawl rule permits lesson and post paths with no separate exclusions found for Googlebot, Google-Extended, GPTBot, ClaudeBot or PerplexityBot. The public llms file lists the posts and category hubs. Server output includes the article text. Quizzes load separately. No authenticated services or private analytics were accessed.
- Links are distinct destinations after normalizing host, path, slash and fragment. All 647 pages had an incoming link in the local site graph and an outgoing body link. No internal article-body destination was absent from both sitemap and static output. This is a path check, not a live crawl of every target or fragment. Suggested sources use topic words in headings, descriptions and openings, with preference for shared categories and reciprocal links. Review them in context.
- Numeric candidates are paragraphs or list items containing percentages or large currency amounts without a same-block external link, with common hypothetical cues filtered. Nearby sources may support them. The freshness screen uses the newest year visible in the extracted body, not a validated source date. These signals use different methods from the earlier audit. Light and moderate effort are planning bands of roughly 1–2 and 3–4 hours per substantive refresh, excluding audio. The queue is sorted for verification urgency. Sort by score for the editorial pass. Eight lessons tie at 58, including [B2B Growth Loop Design](../src/content/growth/b2b-growth-loops.mdx). Start there by replacing the opening revenue generalization with a worked account-expansion example.
