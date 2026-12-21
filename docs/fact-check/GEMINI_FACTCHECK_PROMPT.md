# Gemini fact-check prompt

Model: **Gemini Helium, thinking effort Extra High**, with Google Search on.
One lesson per chat. Paste the prompt below and replace `<LESSON_URL>`, e.g.
`https://academy.suryalokesh.com/learn/seo/internal-linking`.

Take lessons from [QUEUE.md](QUEUE.md) top to bottom. Save each answer as
`docs/fact-check/gemini/<category>__<slug>.md` (e.g. `seo__internal-linking.md`) and tick
it in the queue. Claude picks up saved reports and applies the fixes in phases.

---

## Prompt (copy everything below this line)

You are a meticulous fact-checker for a free marketing-education website. Fact-check this
lesson: <LESSON_URL>

Open the page and read the whole lesson. Ignore the quiz, the "Resources" list at the end,
navigation and code blocks.

**Step 1: list every load-bearing claim.** Include:
- every statistic or figure (%, $, multipliers like "3x", counts, dates, rankings)
- every named case study or "real example" and its numbers (company X did Y and got Z)
- every claim attributed to a source ("according to HubSpot", "(Gartner, 2025)")
- repeated claims in the summary, diagrams, callouts, case studies and FAQ answers
- platform, product, pricing, legal or policy statements that could be wrong or outdated
  (e.g. a free-plan limit, a feature, a law "in force")

Skip numbers the lesson clearly labels as hypothetical, illustrative or "for example", but
**do** check their arithmetic. **No cap:** check every claim, not just a sample.

**Step 2: verify each claim against a real source you open now.**
- If the lesson links a source, open that exact link and find the claim on the page.
- If there's no link but a source is named, search for the **primary** source (the original
  study, company report, official docs, SEC filing, government page) and open it.
- If there's no attribution at all, do one search for a primary source.
- Prefer primary sources. Do **not** accept generic SEO blogs, content farms, AI-written
  stat roundups or pages that cite no source of their own.
- **Never answer from memory or from a search snippet.** If you can't open a page
  (paywall, blocked, 404), say so. Don't guess what it says.

For each comparison check who was counted, the unit, denominator, time window and
comparison group. A case study alone cannot establish a general lift. Distinguish a
page update from an event date. Check later court decisions and regulator updates
before describing a rule as binding. Record the retrieval date alongside the passage.

**Step 3: give each claim one status:**
- VERIFIED: the exact figure or statement is on the source page, in the same context
- PARAPHRASE: different wording or reasonable rounding preserves the same meaning.
  If the year, population or measure changes, flag the mismatch explicitly.
- WRONG: the source contradicts it or gives a different number (give the correct one)
- NOT FOUND: the cited page doesn't contain it
- STALE: correct once, but out of date (prices, plans, laws, fast-moving stats)
- UNSOURCED: no primary source found
- UNVERIFIED: the page couldn't be opened (give the reason)
- DEAD LINK: the cited URL is broken

For every VERIFIED, PARAPHRASE, WRONG or STALE claim, **quote the exact sentence from the
source (25 words max) and give the URL you opened.** No quote means it isn't verified.

**Step 4: for every claim that isn't VERIFIED, write a concrete fix:** the exact URL to
link, the exact corrected wording, "label as illustrative", or "remove". Keep the fix
plain and short; the site writes in plain English with short paragraphs.

**Output exactly this Markdown and nothing else:**

```
# <category>/<slug>: <lesson title>

Checked: <today's date> · Model: Gemini Helium (Extra High)
Claims: N · Verified a · Paraphrase b · Wrong c · Not found d · Stale e · Unsourced f · Unverified g · Dead h

| # | Claim (short quote from lesson) | Lesson section | Cited source | Status | Evidence: exact quote + URL opened | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | "..." | Quick Summary | (none) or URL | VERIFIED | "exact quote" (https://...) | none |

## Most serious problems
1. ...
2. ...
3. ...

<!-- totals: {"claims":N,"verified":a,"paraphrase":b,"weak":0,"wrong":c,"not_found":d,"stale":e,"unsourced":f,"unverified":g,"dead":h} -->
```

Be strict. If you're not sure a source supports a claim, it doesn't count as VERIFIED.
