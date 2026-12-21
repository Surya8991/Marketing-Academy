# Duplicate lesson revisions

17 December 2026 · [Lesson revision commit](https://github.com/Surya8991/Marketing-Academy/commit/4b9ce61) · [Original audit](LESSON_DUPLICATE_AUDIT_2026-12-17.md) · [Before and after measurements](lesson-duplicates-2026-12-17/comparison.csv)

All **62 lessons** in the 9 P1 and 23 P2 pairs now have a distinct task, example or decision. Two lessons each appear in two pairs. The initial revision covered only those 62 lessons. No lesson URL, quiz key or saved progress identifier changed.

## Checks

| Check | Local result |
|---|---|
| Distinct normalized bodies, catalog titles and summaries | 642 of each |
| Repeated passages involving a revised lesson | No shared run of 12 or more normalized words against another lesson |
| Five-word overlap across 32 pairs | Mean Jaccard fell from 0.57% to 0.11%. The drip and automation pair fell from 7.79% to zero. |
| Quiz prompts | 64 rewritten. All 62 lessons have five graded questions. No identical normalized prompt involving a revised lesson. |
| Internal links | 179 lesson links in the revised MDX files resolve. All project and track milestone anchors passed the repository tests. |
| Titles outside the lessons | Synchronized 58 track entries, 110 project cards and 62 project assignment records. |
| Repository checks | TypeScript, ESLint, 150 tests and the 1,000-page production build passed. |
| Rendered pages | All 642 canonical lesson URLs matched the XML sitemap. Each revised H1 and description matched its catalog entry, and every revised page contained its quiz section. |

## Heading follow-up

The original audit also identified 68 lessons whose page heading differed from the catalog. [Review all 68 title changes](lesson-duplicates-2026-12-17/heading-changes.csv). We retained 48 page headings and revised 20 for clarity or grammar. The teaching text, URLs and progress keys stayed the same.

The production build showed one matching H1 on each of the 642 canonical pages and 13 cross-listed pages. All 642 canonical page headings and document titles were distinct. The XML sitemap still listed each canonical lesson once.

The [regression test](../tests/seo-data.test.ts) compares each exported lesson title with the curriculum, track entries, project cards and project assignments. The reader renders the title from `lessonMeta` and suppresses Markdown H1 elements.

## Release verification

The npm 10 clean-install dry run, TypeScript, ESLint, all 150 tests and the production build passed locally. The XML sitemap had 1,727 distinct URLs, including 642 lessons. The 13 alternate lesson routes pointed to their source lessons.

In a fresh Chrome profile, a failed quiz kept the trial onboarding lesson locked. Passing a retry enabled **Mark as complete**. Clicking it dispatched the progress event and completion survived a reload. The link to automation flows opened the correct lesson. Seven representative lesson pages fit a 375 px viewport. The content strategy track opened the revised topic cluster lesson, and the email permissions project displayed its updated title.

These checks cover the local release. Search rankings and Google’s choice of canonical URL still require a later Search Console review.

## What the similarity scores mean

The local MiniLM body similarity score decreased for all nine P1 pairs and 17 of the 23 P2 pairs. In the other six pairs the scores rose. They still share terminology about product-led growth, creator partnerships, email law, North Star metrics, brand budgets and attribution. The table shows the different decisions a learner practices on each page. Keeping those shared terms is intentional.

The comparison reran both sides of each flagged pair with the same local quantized MiniLM model, using normalized mean vectors of 224-token windows and ignoring final fragments shorter than 48 tokens. Quantization and batch composition can move scores slightly from the original audit. Body cosine is a screening measure. It cannot establish whether learners get the same value from two pages.

The passage check uses the original audit’s normalized teaching text, including case narratives and excluding headings, resources, code and quizzes. It covers the 37,851 possible pairs involving at least one of the 62 revised lessons. Short phrases, names and technical terms may recur. The original CSV files describe the baseline at `ecf58c0`. They retain the earlier titles and line numbers. Search Console canonical selection was outside this local review.

## What each lesson teaches

| Priority | First lesson | Companion lesson |
|---|---|---|
| P1 | [Topic Clusters: Planning an Editorial Series](../src/content/content/topic-clusters.mdx) — Assign one reader question per article and resolve competing pitches. | [SEO Content Clusters: Audit Internal Links](../src/content/seo/content-clusters.mdx) — Find missing links and decide whether two pages compete for the same query. |
| P1 | [Email Drip Campaigns for Trial Onboarding](../src/content/email/automation-drips.mdx) — Write a seven-day trial sequence and test when messages must stop. | [Email Automation Flows and Exit Rules](../src/content/email/automation-flows.mdx) — Prioritize competing automations and cancel messages after a purchase. |
| P1 | [LinkedIn Marketing: Profiles and Company Pages](../src/content/social/linkedin.mdx) — Connect the personal profile, company page and enquiry form. | [LinkedIn Thought Leadership: An Expert Series](../src/content/social/linkedin-thought-leadership.mdx) — Use an expert interview to outline four posts with different claims. |
| P1 | [Product Marketing 101: The Five-Stage PMM Cycle](../src/content/product-marketing/pmm-101.mdx) — Follow a product marketer through a five-stage cycle. | [Product Marketing vs Marketing: Launch Ownership](../src/content/product-marketing/pmm-vs-marketing.mdx) — Assign launch decisions to product marketing, sales and channel teams. |
| P1 | [Email Re-engagement and Subscriber Preferences](../src/content/email/reengagement.mdx) — Offer a lower newsletter frequency and verify suppression. | [Customer Win-Back After a Missed Reorder](../src/content/email/winback.mdx) — Estimate incremental margin from reminders sent after a missed reorder. |
| P1 | [AI Search Visibility: Benchmark Brand Mentions](../src/content/ai-marketing/ai-search-ranking.mdx) — Count brand mentions and owned citations across a fixed prompt panel. | [AI Search SEO: Audit a Page for Citation Readiness](../src/content/seo/seo-for-ai-platforms.mdx) — Verify access, evidence and publication readiness for one page. |
| P1 | [Email Copywriting Workshop: Rewrite One Offer](../src/content/copywriting/email-copy.mdx) — Rewrite one offer from subject line to action. | [Lifecycle Email Copy: Test by Customer Stage](../src/content/email/email-copywriting.mdx) — Test distinct messages for customers at different stages. |
| P1 | [Funnel Analysis: Find the Costliest Drop-Off](../src/content/analytics/funnel-analysis.mdx) — Calculate which drop-off is most expensive. | [Funnel Event Tracking and Validation](../src/content/analytics/funnel-analytics.mdx) — Reconcile duplicate events, missing submissions and late payments. |
| P1 | [Activating Warehouse Audiences with Reverse ETL](../src/content/tools/marketing-data-stack.mdx) — Send warehouse audiences to a destination and validate the sync. | [The Marketing Data Stack: Six Layers Explained](../src/content/tools/marketing-data-stack-2026.mdx) — Trace the data through six layers and identify ownership. |
| P2 | [Analyst Briefings: Prepare the Deck and Run the Meeting](../src/content/pr-communications/analyst-relations.mdx) — Rehearse a five-slide briefing with reserved question time. | [Analyst Relations: Plan Quarterly Research Coverage](../src/content/product-marketing/analyst-relations.mdx) — Build a quarterly coverage register and assign evidence gaps. |
| P2 | [Product-Led Growth: Is Self-Service a Fit?](../src/content/fundamentals/plg-fundamentals.mdx) — Decide when self-service is practical. | [Product-Led Growth Experiments: From Activation to Expansion](../src/content/growth/plg.mdx) — Compare activation, teammate adoption and paid expansion. |
| P2 | [Reverse Trials: Design a Safe Downgrade to Free](../src/content/growth/reverse-trials.mdx) — Protect saved work and explain the free plan transition. | [Reverse Trial Economics: Calculate Retained Revenue](../src/content/growth/reverse-trials-monetization.mdx) — Calculate month-three revenue after cancellations. |
| P2 | [Creator Portfolio Strategy: Score a Roster You Can Manage](../src/content/social/creator-economy-strategy.mdx) — Choose a roster under a 12-hour editorial limit. | [Influencer Marketing: Write a Creator Brief and Agree on Rights](../src/content/social/influencer-marketing.mdx) — Specify deliverables, disclosure and ad reuse for one post. |
| P2 | [Agentic Marketing Workflows: Approvals and Escalation](../src/content/ai-marketing/agentic-marketing-workflows.mdx) — Map approval permissions and recover from a partial send. | [Build an AI Marketing Agent: Tools, Memory and Stop Rules](../src/content/ai-marketing/ai-agents-marketing.mdx) — Trace a bounded research agent and flag missing evidence. |
| P2 | [Landing Page Copy: A Headline and Call-to-Action Lab](../src/content/copywriting/landing-page-copy.mdx) — Rewrite the landing page promise and button. | [Landing Page Anatomy: Audit a Mobile Wireframe](../src/content/cro/landing-page-anatomy.mdx) — Test a mobile form, error states and confirmation. |
| P2 | [Brand Voice Governance: Set Standards and Approve Exceptions](../src/content/brand-strategy/brand-voice-system.mdx) — Decide who can approve a sensitive message. | [Voice and Tone: Rewrite One Message for Three Channels](../src/content/copywriting/voice-and-tone.mdx) — Rewrite one outage notice for three channels. |
| P2 | [Email Compliance: Route a US, Canadian and Irish Campaign](../src/content/email/compliance.mdx) — Triage a US, Canadian and Irish campaign and reconcile holds. | [GDPR and CAN-SPAM: Compare Email Permission Rules](../src/content/email/gdpr-can-spam.mdx) — Review the same checkout under US rules and an Irish consumer example. |
| P2 | [Webinar Production: Plan the Live Session and Replay](../src/content/content/webinars.mdx) — Rehearse a demo failure and edit the replay. | [Webinar Conversion: From Registrations to Revenue](../src/content/events-experiential/webinar-strategy-conversion.mdx) — Calculate event-to-sale conversion and route requests. |
| P2 | [Dark Social Analytics: Investigate Unattributed Visits](../src/content/analytics/dark-social.mdx) — Separate direct visits, broken redirects and survey evidence. | [Dark Social Strategy: Design an Opt-In Sharing Test](../src/content/social/dark-social-strategy.mdx) — Test an optional sharing prompt without tracking recipients. |
| P2 | [Cohort Analysis: Build a Retention Table](../src/content/analytics/cohort-analysis.mdx) — Build a table with incomplete observation windows. | [Retention Cohorts: Diagnose Drop-Off and Test a Remedy](../src/content/growth/retention-cohorts.mdx) — Isolate a Week 2 drop and test a remedy. |
| P2 | [Customer Discovery Interviews: Uncover the Current Workaround](../src/content/product-marketing/customer-interviews.mdx) — Reconstruct the last time a user completed a task. | [Win-Loss Analysis: Interview Buyers and Report Deal Decisions](../src/content/product-marketing/win-loss-analysis.mdx) — Interview closed deals and report disputed buying reasons. |
| P2 | [Category Design: When Is a New Category Worth It?](../src/content/fundamentals/category-design.mdx) — Test whether buyer behavior justifies a new category. | [Category Creation: Name and Position a New Market](../src/content/product-marketing/category-creation.mdx) — Compare candidate names and write the positioning card. |
| P2 | [North Star Metric: Count Product Value Delivered](../src/content/growth/north-star-metric.mdx) — Calculate the number of qualifying completed sessions. | [Marketing Team KPIs: Choose a Target and Guardrails](../src/content/marketing-leadership/marketing-kpi-north-star.mdx) — Choose an accountable team target and two guardrails. |
| P2 | [Brand vs. Demand: Allocate a Constrained Budget](../src/content/brand-strategy/brand-vs-demand.mdx) — Fund a constrained quarter using marginal cost and sales capacity. | [Brand and Performance Marketing: Why Both Matter](../src/content/fundamentals/brand-vs-performance.mdx) — Explain how demand creation and capture can influence the same sale. |
| P2 | [Product-Led Sales: Decide When to Hand Off an Account](../src/content/growth/product-led-sales.mdx) — Route a qualified account using activity, requests and exclusions. | [Product-Led Sales Enablement: Equip the Buying Team](../src/content/product-marketing/product-led-sales-pmm.mdx) — Prepare materials for a champion, administrator and budget owner. |
| P2 | [Category Creation: Name and Position a New Market](../src/content/product-marketing/category-creation.mdx) — Test whether buyers understand a proposed category name. | [Category Launch: A 90-Day Go-to-Market Calendar](../src/content/product-marketing/category-creation-gtm.mdx) — Run a 90-day rollout with adoption milestones. |
| P2 | [Finding the Aha Moment: Test an Activation Event](../src/content/growth/activation.mdx) — Find evidence for a first experience of value. | [Activation Rate: Calculate a Fixed Signup Cohort](../src/content/growth/activation-rate.mdx) — Calculate a rate from a fixed set of eligible signups. |
| P2 | [Marketing Attribution: Set Up Reliable Campaign Tracking](../src/content/analytics/attribution.mdx) — Trace campaign tags and reconcile paid order IDs. | [Attribution Models: Split One Sale Four Ways](../src/content/analytics/attribution-models.mdx) — Split a $120 order under four credit rules. |
| P2 | [Email Foundations: Message Types and Triggers](../src/content/email/email-101.mdx) — Classify email by purpose and trigger. | [Your First Email Campaign and ROI](../src/content/email/email-marketing-101.mdx) — Plan a workshop invitation and calculate its return. |
| P2 | [Google AI Mode: Test a Multi-Turn Search Journey](../src/content/seo/ai-mode-search-optimization.mdx) — Follow a buyer through three search turns and verify pricing. | [AI Overviews and GEO: Audit a Definition and Its Sources](../src/content/seo/ai-overviews-geo.mdx) — Audit a definition and the source supporting each claim. |
| P2 | [Automating Content Pipelines: From Recording to Approved Clips](../src/content/ai-marketing/automating-content-pipelines.mdx) — Track recording timestamps and preserve context across clips. | [Automating Marketing Reports: Validate Before Delivery](../src/content/ai-marketing/automating-marketing-reports.mdx) — Hold reports when source data is incomplete. |
| P2 | [AI Overviews and GEO: Audit a Definition and Its Sources](../src/content/seo/ai-overviews-geo.mdx) — Evaluate a glossary example in an AI Overview. | [LLM Optimization: Check Brand Facts Across Languages](../src/content/seo/llmo.mdx) — Compare language-specific product claims and localized community evidence. |
