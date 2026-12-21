---
name: lesson-fact-check
description: Verify Marketing Academy lesson claims, document evidence and reconcile authorized corrections across MDX and quizzes. Use for lesson fact checks, source audits or the Phase F queue, including reviews before writing FAQs.
---

# Marketing Academy lesson review

Read AGENTS.md Rules 11, 40, 83, 98–101 and the current phase in docs/FIX_PLAN_2026-12-21.md. Use local MDX and canonical category/slug keys. For a queue batch take the first four unchecked keys in docs/fact-check/QUEUE.md unless the user specifies another scope.

## Inspect the evidence

Use Claude Blog’s blog-factcheck skill for the report when available. The review itself is read-only. Keep the report separate from any editing pass authorized by the user. Inspect the introduction, callouts, examples, tables, chart labels, summaries and FAQs. Recalculate worked examples and label hypothetical data. Exclude code samples and trailing resource links when deciding whether a reader can see a citation.

Open each cited page and look for the primary source of unsupported claims. Record a brief matching passage and fetch date. Distinguish an inaccessible source from a contradiction. Mark unsupported claims unverified and reject unsourced roundups even if their wording matches. Trace repeated coverage to its upstream study.

For each figure identify the population, time window, unit and denominator. Check the precise comparison and whether a control group exists. A platform’s registrations per asset cannot establish visitor conversion. A case study cannot establish a typical lift. Distinguish a page update from a campaign date and a proposal from an effective rule. For legal claims check the jurisdiction, current regulator guidance and any later court or agency decision.

Check the methods and footnotes of long reports. If the first extract ends early, search the full document for the figure and nearby labels before recording a mismatch. If a later batch supplies missing context, link the two reports and revisit the affected wording.

## Record the decision

Use docs/fact-check/claude-blog-B02.md as the table template and give each new report a unique batch number. Include the original Git revision and flag any pre-existing local edits. Use a level-two heading for each canonical key and a final Evidence section. Cite sources by ID with tier, direct URL and short excerpt. Use the template scores. Record a dash for an unverified claim with no available source. Every positive match requires an opened source and supporting passage. Tie new facts to evidence too. Check the queue box only once a report exists.

## Apply authorized fixes

Preserve supported facts. Qualify an overstatement, remove a claim that cannot be substantiated or use a clearly hypothetical exercise. Avoid silently substituting another cohort or date. Search for the figure, alternate units and wording in curriculum, lesson SEO, resources, quizzes, projects, narration inputs and related lessons. Keep quiz option order and correct indices. Add FAQs only after corrections and keep answers within the lesson evidence.

Run node --import tsx --test tests/fact-check.test.ts tests/seo-data.test.ts tests/projects-data.test.ts and the plan’s local verification chain. Inspect rendered citation anchors, quiz availability, heading targets and visible FAQs against FAQPage JSON-LD. Compare each existing narration and queued script with the corrected MDX. Refresh stale audio and verify the rendered player. Check for active workers before updating a paused queue and preserve unrelated jobs. After a local MDX commit regenerate lesson dates using node scripts/lesson-dates.mjs. Record reviewed counts, unresolved evidence and the next unchecked key. Respect the user’s local-only scope.

## Parallel reviews and final checks

1. Reserve disjoint canonical keys and batch IDs against the same starting revision. Give one editor responsibility for reconciling shared files, report totals and queue checkboxes. Recheck each overlapping proposal against the question and the source before accepting it.
2. Record original line numbers as comma-separated integers. Use a single dash for missing evidence on a U row. For several sources, separate IDs with commas and check each excerpt. Recount V, P, W, N, R and U from the final rows, including zero counts, on the claim summary line. A rejected roundup and an unavailable source require different decisions.
3. After an edit, read the remaining headings, diagrams, example answers, quizzes, resource notes and project scoring criteria. Search for the old number, words and unit across the project. A study of personalized calls to action cannot establish the effect of changing the wording alone. A before-and-after change does not establish incremental impact. Label any classroom benchmark as an assumption and recalculate the answer.
4. Keep useful teaching depth when removing claims. Replace a weak anecdote with a sourced example or a clearly labeled exercise. Use strict JSON inside VerticalFlow nodes, decisions and edges. Run the vertical-flow test alongside the fact-check, SEO and project tests. Recheck original answer positions and read every revised option against the question.
5. Check generated heading IDs after changing a heading. Match the lesson's real heading in each project step. Inspect a production build for body links, FAQ answers, structured data, quiz and player availability. Regenerate dates after committing substantive lesson batches. The date generator treats changes to more than 100 lessons in one commit as a site-wide sweep.

## Revisit an unverified group

1. Preserve the original report. Assign IDs by counting U rows within each batch, across all lesson headings. Read the named claim and the section at the original revision. Record any mismatch between the original lines and the claim label.
2. Follow the verdict definitions in [the second review](../../../docs/fact-check/rechecks/README.md). Verify each element of a compound claim. Identify the precise contradiction for C, the unsupported remainder for P and the remaining evidence gap for U. Use D for exercises whose assumptions or logic you checked. Keep mixed real and hypothetical groups separate from pure exercises.
3. Trace the conclusion through worked examples, project scoring, track questions and incorrect choices as well as the correct answer. Keep training permissions distinct from search access, gross benefits distinct from net returns, and an observed association distinct from a causal claim. Check every renamed heading with the project test, even if a legacy HTML ID remains.
4. Reconcile all review IDs against the original reports in `tests/fact-check.test.ts`. Check the rendered body, FAQ, narration script and player. Compare each recorded source hash and any paused queue entries with the current MDX, including resource notes. Preserve unrelated jobs.
