# Fixes for pilot B06 (2026-12-20)

## marketing-leadership/freelance-consulting-marketer
| Report # | Status | Change made |
|---|---|---|
| 3 | NOT FOUND | Removed tier-1 ($175-$300) / tier-2 ($125-$225) figures; now "consultants in higher-cost cities typically charge more" |
| 4 | PARAPHRASE | Retainer line now "Retainers typically run $1,500-$15,000+/month, with fractional-CMO-level work at $5,000-$15,000+", linked to strategicpete |
| 5 | UNSOURCED | Removed "10-15%" in Quick Summary, Pricing section and Key Takeaways; now "a little less / somewhat below" the hourly rate |
| 6 | UNVERIFIED | Removed "58%"; now "one 2026 freelance benchmark report ranks it as freelancers' top challenge" (jobbers.io link kept) |
| 7 | UNVERIFIED | "3-5x / 3-5 times" softened to "typically convert far better" in Quick Summary, client-acquisition section and Key Takeaways |
| 8 | UNSOURCED | Removed "up to 80%" CAC figure; now "typically cost less to win than paid or outbound leads" |
| 9 | VERIFIED | Added inline IRS self-employment tax link (suggested by report) |

Needs manual check: #6 and #7, the jobbers.io report returned HTTP 403, so the softened claims still lean on an unfetched source.

## fundamentals/abm-fundamentals
| Report # | Status | Change made |
|---|---|---|
| 1 | UNSOURCED | "11 stakeholders (Salesforce State of Marketing, 2025)" → "a buying group of several stakeholders" |
| 2 | PARAPHRASE | Adyen InAction: where "Australia and New Zealand" → "Australia"; timeframe "2023-2024 campaign" → "Results as of August 2024" |
| 3 | UNSOURCED | 5% in-market attribution changed from "(DemandScience, 2025)" to the LinkedIn B2B Institute 95:5 rule, linked to https://business.linkedin.com/advertise/resources/b2b-institute/how-b2b-brands-grow (fetched: page describes the 95-5 rule and "the 95% of out-market buyers"). The b2b-institute hub URL suggested in the report did not mention the rule, so I didn't use it. |
| 4 | UNSOURCED | Removed "29% lift ... within 24 hours (ZoomInfo, 2025)" sentence |
| 6 | UNSOURCED | Removed "34% higher win rates ... (ZoomInfo, 2025)"; now "The strongest programs run on a shared KPI contract between Marketing and Sales." |

Needs manual check: #5, the Auth0 InAction (WEAK). Its figures appear on the TripleDart listicle, but there is no primary source, and "from ABM-touched accounts" and date="2025" are not on the page. The text was left unchanged.

## content/ai-contentops-workflows
| Report # | Status | Change made |
|---|---|---|
| 1 | NOT FOUND | Removed the CMI "73%" Quick Summary bullet and deleted the entire CMI InAction block. I didn't add the Ahrefs figure because it was not verified. |
| 2 | PARAPHRASE | Mastercard InAction `what`: "every marketing and enterprise AI use case" → "AI use cases across the enterprise" |
| 3 | NOT FOUND | Removed the AI Council paragraph; InAction concept "AI Governance Council" → "Centralized AI governance team". Body now says the function grew from one employee to five specialists (Dataversity link inline) and the 2024 60% rise |
| 4 | NOT FOUND | Removed "trained over 90% of their marketing staff" sentence |
| 5 | UNSOURCED | Rewrote the HubSpot case to describe it qualitatively, linking https://blog.hubspot.com/marketing/how-ai-changed-our-editorial-process (fetched). It now covers the AI-first model from June 2025, a separate fact-check phase adding 30-60 min per post, a required QA checker, and a post count that "stayed about the same". The 40% output and bounce-rate claims were removed. The heading is unchanged. |

Needs manual check: the section heading "Case Study 2: HubSpot (2024-2025 Content Scale-Up)" no longer quite fits the content (output did not scale). I left it unchanged to avoid breaking anchors.

## fundamentals/5cs-framework
| Report # | Status | Change made |
|---|---|---|
| 1 | WEAK | Added Wikipedia 3Cs model link; "1982" left unchanged |
| 2 | WRONG | "In 2021" → "In late 2020", with NBC News link |
| 3 | VERIFIED | Covered by the NBC link added in #2 |
| 4 | NOT FOUND | Halo Top InAction: dropped "21% market share" (where now "dominated by incumbents Nestle and Unilever"); benefit → "Unilever had lost 1.5 share points to Halo Top by October 2017, and Halo Top sold 17M+ pints in 2016, a 2,500% increase in sales." (re-fetched fooddive, all three confirmed; article dated Oct 23, 2017) |
| 5 | PARAPHRASE | Now "44% of companies lack competitor visibility in their CRM", linked to Crayon 2025 report |
| 6 | UNSOURCED | Removed "108% more likely"; now qualitative ("Strong competitive intelligence helps sales teams win deals") |
| 7 | UNVERIFIED | MVMT InAction: source switched to the TechCrunch URL confirmed by the report. Removed "$60M (2016)" and "up to $200M with earnouts". "Instagram-native" is now "social ads on Facebook and Instagram". Benefit now reads "$71M in revenue in 2017 ... acquired for $100M in 2018." |

Needs manual check: #1 (the 1982 first edition is not confirmed on a fetched T1/T2 page; quiz Q5 also cites 1982). #7: the TechCrunch figures come from the report's check; I did not re-fetch them.

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "marketing-leadership/freelance-consulting-marketer" Q2 option index 1 | "Retainers typically price 10-15% below hourly rates but buy predictable, recurring income and priority client access" | "Retainers typically price somewhat below hourly rates but buy predictable, recurring income and priority client access" | 10-15% unsourced, removed from lesson |
| src/lib/quizzes.ts | same key, Q2 explanation | "Retainers usually run 10-15% cheaper per hour than one-off rates, but" | "Retainers usually run somewhat cheaper per hour than one-off rates, but" | same |
| src/lib/quizzes.ts | same key, Q3 option index 1 | "A former employer or existing network connection, since referrals convert 3-5 times better than cold channels" | "A former employer or existing network connection, since referrals typically convert far better than cold channels" | 3-5x unverified, softened in lesson |
| src/lib/quizzes.ts | same key, Q3 explanation | "and referrals convert 3-5 times better because the prospect already trusts" | "and referrals typically convert far better because the prospect already trusts" | same |
| src/lib/quizzes.ts | "content/ai-contentops-workflows" Q2 question | "According to data from the Content Marketing Institute in 2025, what percentage of enterprises using AI enforce a human-in-the-loop review step before publishing content?" | "What review step does the lesson's human-in-the-loop model require before AI-generated content is published?" | CMI 73% not found, removed from lesson |
| src/lib/quizzes.ts | same key, Q2 options 0-3 (keep order, correct stays 3) | "Only 15% of enterprises review drafts manually" / "Approximately 35% of companies require an editor check" / "Exactly 50% of brands use AI and manual review" / "73% of enterprises enforce a mandatory human review step before publication" | "None, raw AI drafts can be published directly if the prompt was good" / "A spell-check pass only" / "A review only after a reader reports an error" / "Humans oversee, edit, and approve the AI output before publication" | same |
| src/lib/quizzes.ts | same key, Q2 explanation | "Data from late 2024 and 2025 reveals that 73% of enterprise content teams have implemented a mandatory human review step (human-in-the-loop) for AI-generated drafts to prevent issues like inaccuracies and brand voice drift." | "In the human-in-the-loop (HITL) model, people oversee, edit, and approve AI-generated drafts before publication, which prevents issues like inaccuracies and brand voice drift." | same |
| src/lib/quizzes.ts | same key, Q3 question | "How did Mastercard scale its marketing AI programs securely during 2024 and 2025?" | "How did Mastercard scale its AI governance as AI use cases grew in 2024?" | AI Council and marketing scope not in source |
| src/lib/quizzes.ts | same key, Q3 option index 1 | "By creating a cross-functional AI Council and integrating risk assessments directly into existing enterprise workflows" | "By growing a centralized AI governance team from one employee to five specialists who assess AI systems before deployment" | same |
| src/lib/quizzes.ts | same key, Q3 explanation | "Mastercard built a cross-functional AI Council consisting of legal, security, privacy, and marketing experts. By embedding AI risk assessment into their existing enterprise workflows, they enabled fast, secure deployment of AI tools." | "Mastercard's centralized AI governance function grew from a single employee to five specialists, absorbing a 60% jump in AI systems needing assessment in 2024." | same |
| src/lib/quizzes.ts | same key, Q5 question | "What outcome did HubSpot report after adopting its 'AI plus editor' framework across its global blogs in 2024-2025?" | "What did HubSpot report after its blog team switched to an AI-first writing model in June 2025?" | 40% output / bounce-rate claims unsourced, removed |
| src/lib/quizzes.ts | same key, Q5 option index 0 (correct stays 0) | "Content output increased by 40% while search rankings and bounce rate held steady" | "Fact-checking became a separate phase and a QA checker a required step, while post count stayed about the same" | same |
| src/lib/quizzes.ts | same key, Q5 option index 1 | "Content output decreased by 40% as editorial review slowed the publishing pace" | "Writers were removed from the process and posts were published straight from AI" | removes the fabricated 40% from the distractor |
| src/lib/quizzes.ts | same key, Q5 explanation | "Under HubSpot's model, writers built drafts from internal research and interviews using AI, and professional editors verified sources and aligned tone before publishing. This increased content output by 40% while search rankings and bounce rate remained steady, showing editorial control was preserved at scale." | "HubSpot kept writers at the center when it went AI-first: fact-checking became its own phase (adding 30 to 60 minutes per post) and a QA checker became a required step. Post count stayed about the same while posts got longer, showing AI changed how the team works more than how much it publishes." | same |
| src/lib/quizzes.ts | "fundamentals/5cs-framework" Q4 question | "According to research cited in the lesson, what is the impact of competitive intelligence visibility on sales performance?" | "According to Crayon's 2025 report cited in the lesson, what competitive intelligence gap do many companies have?" | 108% unsourced; 44% scope corrected |
| src/lib/quizzes.ts | same key, Q4 option index 1 (correct stays 1) | "Sales teams with strong competitive intelligence are 108% more likely to report positive revenue impact" | "44% of companies lack competitor visibility in their CRM" | same |
| src/lib/quizzes.ts | same key, Q4 explanation | "A Crayon report found that 44% of companies have zero competitive tracking. However, sales teams equipped with competitive intelligence are 108% more likely to drive revenue growth because they can handle objections and highlight differentiators." | "Crayon's 2025 State of Competitive Intelligence report found that 44% of companies lack competitor visibility in their CRM, which leaves sales teams without the context to handle objections and highlight differentiators." | same |
| src/lib/projects/fundamentals.ts | line ~3451 (5cs-framework project) | "The lesson cites Crayon's 2025 finding that 44% of companies have zero visibility into what competitors are doing, while sales teams with strong competitive intelligence are 108% more likely to report positive revenue impact — Competitors is not a step to skip." | "The lesson cites Crayon's 2025 finding that 44% of companies lack competitor visibility in their CRM — Competitors is not a step to skip." | 108% unsourced; 44% scope corrected |

No `curriculum.ts` changes needed (no lessonMeta title or summary contained a changed figure).
