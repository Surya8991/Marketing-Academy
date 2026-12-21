# Lesson reader review

16 December 2026 · Phase 5 implemented and [checked in the production build](SEO_GEO_AUDIT_2026-12-16.md#release-verification)

## Quiz verification on 17 December

The [lesson revisions](LESSON_DUPLICATE_REVISIONS_2026-12-17.md#release-verification) changed 64 graded questions. In the browser, a failed submission left completion locked. Passing the retry unlocked **Mark as complete**. The learner still needed to select it to record progress. Reloading preserved completion.

## Phase 5 changes

The findings below describe the original reader. The following changes address the seven findings.

| Area | Implementation |
| --- | --- |
| Graded quiz | The route owns the single five-question quiz. All seven inline questions across five lessons now use [PracticeCheck](../src/components/PracticeCheck.tsx), with local feedback only. Previously saved pass records remain intact because both quizzes wrote the same key. |
| Navigation | The [contents menu](../src/components/TableOfContents.tsx) and completion shortcut move keyboard focus to their destination. The lesson column reserves space for the sticky bars when jumping to headings, quizzes and projects. |
| Tracking links | [UTM tagging](../src/content/analytics/utm-tagging.mdx) has four individually copyable examples. A soft break can occur between parameters. |
| Tables | A single scrolling region keeps the first column visible. Overflow adds keyboard-accessible left and right controls with boundary states. |
| Code | [LessonExamples](../src/components/LessonExamples.tsx) offers wrapping and copying. Wrap is initially on. Copy uses the original text, including whitespace. If clipboard access fails, the text is selected for manual copying. |
| Progress | [ReadingProgress](../src/components/ReadingProgress.tsx) measures the article on lesson pages. It reaches the end when the article bottom enters the viewport. The blog retains document-based progress. |
| Headings | Updated the three titles while keeping the former fragment IDs alongside the new heading IDs. |

The [lesson reader tests](../tests/lesson-reader.test.ts) check each canonical lesson for a five-question quiz, prevent authored duplicates and guard the old links. Use the review below as a list of regression cases.

### Verification

All 642 built lessons contained one graded quiz. In isolated Chrome tests the five practice sets left quiz, XP, review and completion records unchanged. A 3/5 submission remained locked, a 4/5 retry unlocked completion and the pass survived reload. Prior pass records were left untouched.

With wrapping enabled, all 34 code blocks fit at each measured width. The 172 tables needed internal scrolling in 31 cases at 320 px, nine at 390 px, zero at 768 px and four each at 1024 and 1440 px. None exceeded its frame. Tested the table controls, keyboard navigation, copy payloads and manual selection fallback. The five sampled mobile headings landed 128 px from the top, below the 109 px sticky controls. The reading bar reached the end at the article boundary and stayed there when expanding projects.

## Original findings

## 1. Give each lesson one graded quiz

Five lesson files include an inline quiz in addition to the [lesson page quiz](../src/app/learn/%5Bcategory%5D/%5Blesson%5D/page.tsx). Both use the same category and slug, so the [quiz](../src/components/Quiz.tsx) writes the same pass record and renders a duplicate `quiz-section` ID. [MarkComplete](../src/components/MarkComplete.tsx) jumps to the first match.

- [AI-powered insights](../src/content/analytics/ai-powered-insights.mdx#L75), one inline question
- [Product-led sales](../src/content/growth/product-led-sales.mdx#L111), one
- [AI email personalization](../src/content/email/ai-email-personalization-scale.mdx#L94), three
- [Creator economy strategy](../src/content/social/creator-economy-strategy.mdx#L119), one
- [Parasocial relationships](../src/content/psychology/parasocial-relationships-marketing.mdx#L89), one

In an isolated Chrome profile, answering the one inline question correctly in AI-powered insights enabled “Mark as complete”. After reload, the untouched five-question quiz showed “Already passed”. This unlocked the button. It did not automatically mark the lesson complete.

Keep only one graded quiz. If the shorter questions are useful, give them an ungraded practice component with separate IDs and no progress, XP or review writes. Test that only four or five correct answers on the standard quiz unlock completion. Preserve existing learner records.

## 2. Keep jump targets visible on phones

At 390 px, selecting the third item in [On this page](../src/components/TableOfContents.tsx) hid the heading behind the sticky bars in How search works, Retention cohorts, UTM tagging, STP and Schema structured data. In four cases the target started 80 px down and the menu extended to 109 px. The quiz shortcut in How search works placed the quiz at the top of the viewport, obscuring the start of the question.

Use the combined sticky bar height plus spacing for the [heading offset](../src/app/globals.css), quiz and project targets. Check fragment links, keyboard focus and the completion shortcut.

## 3. Keep examples inside the lesson

In [UTM tagging](../src/content/analytics/utm-tagging.mdx), inline code in a [callout](../src/components/Callout.tsx) made the document 537 px wide at both 320 and 390 px. Allow long tokens to wrap inside examples. Verify copying retains the exact URL.

## 4–5. Improve table and code block scrolling

The following counts measure horizontal scrolling inside each element. Code indentation and wide data comparisons can warrant scrolling. The page itself should remain within the viewport.

| Viewport | Article | Tables needing scroll, of 172 | Code blocks needing scroll, of 34 |
| ---: | ---: | ---: | ---: |
| 320 | 288 | 92 | 31 |
| 390 | 358 | 22 | 30 |
| 768 | 720 | 0 | 8 |
| 1024 | 624 | 0 | 13 |
| 1440 | 656 | 0 | 11 |

Use a single scroll region for [tables](../mdx-components.tsx) with an edge cue when more columns exist and persistent row labels for wide comparisons. Check Week 0 against Week 8 in [Retention cohorts](../src/content/growth/retention-cohorts.mdx). Offer copy and wrap controls for longer code blocks. Test whitespace and keyboard access in [Schema structured data](../src/content/seo/schema-structured-data.mdx).

## 6. Measure the article separately

[ReadingProgress](../src/components/ReadingProgress.tsx) includes the footer, quiz and related lessons. The indicator was at 80–85% when the bottom of the article reached the viewport bottom on the five sampled mobile pages. Consider measuring the article alone and keeping quiz status separate. Check that expanding notes or a project leaves the reading percentage unchanged.

## 7. Update visible diagram headings

[CTA copy](../src/content/copywriting/cta-copy.mdx#L97), [Urgency design](../src/content/cro/urgency-design.mdx#L48) and [Pricing and packaging](../src/content/product-marketing/pricing-packaging.mdx#L146) still say Mermaid. Remove those prefixes while preserving the old fragment IDs for saved links.

## Scope

Parsed 642 canonical MDX lessons and checked the generated pages for duplicate quiz IDs. Re-rendered all table and code block markup with production styles and fonts at the measured article widths. Confirmed examples on the actual pages. Used Chrome with local production assets, temporary storage and external requests blocked. External integrations and other browsers were outside this review.
