// Search-result titles and descriptions for lessons, kept apart from lessonMeta.
//
// The visible lesson title, the catalog and project labels stay in sync (AGENTS.md
// Rule 98), so wording aimed at search results lives here instead of in the MDX.
// Editing this file does not change a lesson's dateModified (Rule 83 derives dates
// from MDX commits), which is right: a snippet rewrite is not a content update.
//
// Keys are canonical `sourceCategory/slug`. `title` replaces lessonMeta.title in the
// document <title> and social cards; `description` replaces the summary-derived meta
// description. Both must describe only what the lesson teaches: no new statistics.
// Checked by tests/lesson-seo.test.ts.
//
// Wave A (2026-12-20): lessons ranking in the top 20 with real impressions in the
// Dec 15-18 Search Console export. See docs/SITE_CONTENT_IMPROVEMENT_PLAN_2026-12-20.md.
// Wave B (2026-12-21): 233 more lessons; see docs/FIX_PLAN_2026-12-21.md.

export type LessonSeo = { title?: string; description?: string };

export const LESSON_SEO: Record<string, LessonSeo> = {
  "seo/keyword-research": {
    title: "Keyword Research for Beginners: Step-by-Step Guide",
    description: "Learn keyword research step by step: find what customers search, match search intent, and decide which keywords deserve their own page. A free beginner lesson.",
  },
  "tools/all-in-one-tools": {
    title: "All-in-One Marketing Platforms Compared",
    description: "Compare all-in-one marketing platforms such as HubSpot, Salesforce Marketing Cloud and Marketo, and learn when a suite beats a stack of separate tools.",
  },
  "tools/cro-tools": {
    title: "CRO Tools: 10 A/B Testing and Heatmap Tools",
    description: "Compare 10 conversion rate optimization tools for A/B testing, heatmaps, session recordings and form analytics, and learn how to put them to work.",
  },
  "legal-compliance/ftc-advertising-law": {
    title: "FTC Advertising Law: Truth-in-Advertising Rules",
    description: "How the FTC's truth-in-advertising standard works, what substantiation you need before making a claim, and what recent enforcement actions teach marketers.",
  },
  "product-marketing/messaging-hierarchy": {
    title: "Messaging Hierarchy: How to Build One (with Examples)",
    description: "Build a messaging hierarchy that keeps every touchpoint consistent, from tagline to feature copy, with real company examples and five common mistakes to avoid.",
  },
  "events-experiential/pop-up-retail-experiences": {
    title: "Pop-Up Retail Marketing: Plan and Measure a Pop-Up Store",
    description: "Why brands run pop-up stores as marketing, how to choose a site beyond foot traffic, and how to measure brand lift instead of only counting sales.",
  },
  "copywriting/ogilvy-halbert-sugarman": {
    title: "Ogilvy, Halbert and Sugarman: Copywriting Principles",
    description: "The copywriting principles of David Ogilvy, Gary Halbert and Joseph Sugarman, the framework they share, and how to apply it to today's ads and landing pages.",
  },
  "affiliate-marketing/affiliate-vs-paid-media-mix": {
    title: "Affiliate vs Paid Media: Measuring Incrementality",
    description: "Find out whether affiliate spend creates new sales or claims ones you'd get anyway, using holdout and geo tests, and decide where affiliate fits in your budget.",
  },
  "events-experiential/event-registration-pricing": {
    title: "Event Ticket Pricing: Early-Bird and Group Tiers",
    description: "Set early-bird tiers, group discounts and final prices for a paid conference or workshop, with deadlines that mean something and pricing that protects turnout.",
  },
  "affiliate-marketing/affiliate-program-negotiation": {
    title: "Negotiating Affiliate Deals: Fees and Exclusivity",
    description: "Negotiate flat-fee or performance-only affiliate deals, minimum guarantees and exclusivity, with a worked example of how leverage shifts with brand size.",
  },
  "ai-marketing/rag-for-marketers": {
    title: "RAG for Marketers: Retrieval-Augmented Generation",
    description: "How retrieval-augmented generation (RAG) lets AI answer from your brand docs, product data and approved messaging, with a four-step playbook.",
  },
  "events-experiential/event-pr-media-relations": {
    title: "Event PR: How to Get Press to Attend Your Event",
    description: "Get journalists and analysts to attend your event, build a press kit they will use, handle embargoes, and turn one day of coverage into a lasting story.",
  },
  "psychology/parasocial-relationships-marketing": {
    title: "Parasocial Relationships in Marketing and Creator Trust",
    description: "Why audiences trust creators like friends, how that one-sided bond drives purchases, and where disclosure rules and ethics draw the line for brands.",
  },
  "psychology/curiosity-gap-zeigarnik-effect": {
    title: "Curiosity Gap and the Zeigarnik Effect in Marketing",
    description: "Why an unanswered question pulls readers in, the 1927 Zeigarnik study behind it, and how to use curiosity in headlines and subject lines without clickbait.",
  },
  "marketing-leadership/cmo-role-today": {
    title: "What Does a CMO Do? The CMO Role Today",
    description: "What the chief marketing officer role involves today, why CMO tenure stays short, how the job's scope has changed and what boards judge CMOs on.",
  },
  "pr-communications/earned-owned-paid-media": {
    title: "Earned, Owned and Paid Media Explained for PR",
    description: "The difference between earned, owned and paid media, why earned coverage carries more trust than ads, and how PR teams measure it and combine all three.",
  },
  "product-marketing/pmm-vs-marketing": {
    title: "Product Marketing vs Marketing: What's the Difference?",
    description: "How product marketing differs from general marketing and demand gen, who owns which launch decisions, and how to settle disputes over claims and channels.",
  },
  "content/serialized-content-strategy": {
    title: "Content Series Strategy: Plan a Serialized Series",
    description: "Plan a recurring content series that brings people back for the next episode, with real examples, a planning framework and ways to measure return visits.",
  },
  "content/interactive-content": {
    title: "Interactive Content Marketing: Calculators and Quizzes",
    description: "How calculators, quizzes and configurators earn engagement and leads, with real company examples, a build playbook and the mistakes to avoid.",
  },
  "content/ebooks-whitepapers": {
    title: "Ebooks and Whitepapers for B2B Lead Generation",
    description: "How gated ebooks and whitepapers generate qualified B2B leads, what makes them convert, and how to build one worth trading an email address for.",
  },
  "copywriting/storytelling-copy": {
    title: "Storytelling in Copywriting: A Four-Part Framework",
    description: "Use a four-part story to show a customer solving a problem in your copy, with real examples, common mistakes and a way to test what readers remember.",
  },
  "content/what-is-content-marketing": {
    title: "What Is Content Marketing? A Beginner's Guide",
    description: "What content marketing is, why distribution matters more than production now that AI makes drafts cheap, and how to build an owned audience that trusts you.",
  },
  "events-experiential/conference-sponsorship-roi": {
    title: "Conference Sponsorship ROI: Evaluate and Negotiate",
    description: "Judge whether a conference sponsorship is worth the price using cost per qualified meeting, find your negotiation leverage and compare deals side by side.",
  },
  "psychology/scarcity-urgency": {
    title: "Scarcity and Urgency Marketing: How FOMO Works",
    description: "The psychology of scarcity, urgency and FOMO, the research behind it, the two types of scarcity, and real examples of brands putting them to work.",
  },
  "growth/north-star-metric": {
    title: "North Star Metric: How to Define and Measure It",
    description: "Define a North Star Metric that counts the value customers get from your product, calculate it from product events, and check whether the number can be gamed.",
  },
  "legal-compliance/ai-generated-content-ftc": {
    title: "AI-Generated Content and the FTC: Reviews and Disclosure",
    description: "What FTC rules mean for AI-generated marketing content: fake reviews, undisclosed connections, deepfakes and impersonation, and how to review it safely.",
  },
  "tools/email-marketing-tools": {
    title: "Best Email Marketing Tools: Top 10 Compared",
    description: "Compare 10 email marketing tools, including Klaviyo, Mailchimp, ActiveCampaign and Brevo, and choose the right one for your list size, budget and goals.",
  },
  "paid-ads/retail-media": {
    title: "Retail Media Networks: Amazon, Walmart and Instacart Ads",
    description: "How retail media networks such as Amazon Ads, Walmart Connect and Instacart Ads work, how the major platforms compare and which metrics to track.",
  },
  "email/segmentation": {
    title: "Email Segmentation: Strategies and Examples",
    description: "Learn the four dimensions of email segmentation, see what it delivers in practice, and start with the fastest win: splitting your list by engagement.",
  },
  "brand-strategy/brand-vs-marketing": {
    title: "Brand vs Marketing: What's the Difference?",
    description: "Brand is what people think and feel about you; marketing is how you reach them. Learn the difference, why it matters and where companies confuse the two.",
  },
  "paid-ads/google-search-ads": {
    title: "Google Search Ads Strategy for Beginners",
    description: "How the Google Ads auction works, how to structure campaigns and ad groups, when to use each keyword match type and how to write search ads people click.",
  },
  // Wave B (2026-12-21): lessons with a visible title of 20 characters or fewer, or a
  // summary that is clipped (>160) or padded (<70) in search results. See
  // docs/FIX_PLAN_2026-12-21.md, Phase D.
  "affiliate-marketing/affiliate-attribution-multi-touch": {
    description: "Learn why last-click attribution undervalues many affiliates, how multi-touch models split credit, and how cross-device tracking and cookie changes affect it.",
  },
  "affiliate-marketing/affiliate-commission-structures": {
    description: "Compare flat fee, revenue share, tiered and hybrid affiliate commission models, see typical rates, and pick the structure that rewards the right behavior.",
  },
  "affiliate-marketing/affiliate-content-sites-seo": {
    description: "See how review and comparison sites earn affiliate revenue, why Google's site reputation abuse policy changed affiliate SEO, and what makes a review page rank.",
  },
  "affiliate-marketing/affiliate-program-launch-checklist": {
    description: "Follow a week-by-week checklist to launch an affiliate program: strategy, tracking and platform setup, onboarding, first recruits and launch validation.",
  },
  "affiliate-marketing/affiliate-program-management": {
    description: "Learn how to run an affiliate program day to day: pick the right tracking layer, set payout schedules and thresholds, and keep top affiliates active.",
  },
  "affiliate-marketing/amazon-associates-marketplace": {
    description: "See how Amazon Associates pays out, how its short cookie window works, and how marketplace affiliate programs differ from brand-run ones.",
  },
  "ai-marketing/ai-chatbots-marketing-strategy": {
    description: "Decide when a marketing chatbot helps or hurts, pick rule-based or LLM chat, design qualification flows, set human handoff rules and measure ROI.",
  },
  "ai-marketing/ai-competitive-intelligence": {
    description: "Build an AI competitive intelligence system with monitoring tools, LLM summaries, automated alerts, win/loss pattern detection and sales battlecards.",
  },
  "ai-marketing/ai-crm-automation": {
    title: "AI CRM Automation: Lead Scoring, Routing and Nurture",
    description: "See how AI layers onto HubSpot, Salesforce and Pipedrive to score leads, route replies and trigger nurture, with worked examples and guardrails to set first.",
  },
  "ai-marketing/ai-dynamic-pricing-personalized-offers": {
    description: "Learn how AI personalizes prices, discounts and bundles from predicted willingness to pay, the regulatory and consumer backlash risks, and a safe line to hold.",
  },
  "ai-marketing/ai-marketing-101": {
    title: "AI in Marketing 101: What It Can and Cannot Do",
    description: "A plain introduction to AI in marketing: what it actually is, why it matters, a practical playbook, real company examples and the common mistakes to avoid.",
  },
  "ai-marketing/ai-marketing-governance-compliance": {
    description: "Set up AI marketing governance: learn the three risk surfaces, protect customer data, keep disclosures honest, hold vendors accountable and write a policy.",
  },
  "ai-marketing/ai-marketing-team-org-design": {
    description: "Learn how AI is changing marketing team structure, roles and hiring, what stays human versus what AI owns, and a practical restructuring framework.",
  },
  "ai-marketing/ai-marketing-tech-stack": {
    description: "Decide whether to buy an all-in-one AI platform, combine point solutions or build on an LLM API, using a framework based on team size and resources.",
  },
  "ai-marketing/ai-paid-ads": {
    title: "AI for Paid Ads: Copy, Creative and Audience Research",
    description: "Use AI to research audiences, write ad copy, generate creative variations with a concept matrix, and get the most from Performance Max and Advantage+ campaigns.",
  },
  "ai-marketing/ai-seo": {
    title: "AI for SEO: Keyword Clustering, Briefs and AI Overviews",
    description: "Use AI to cluster keywords by intent, build content briefs and internal link maps, and optimize for AI Overviews, with a playbook and common mistakes.",
  },
  "ai-marketing/choosing-marketing-automation-stack": {
    description: "Pick which marketing tasks to automate first: audit manual work, rank candidates with a simple formula, keep key tasks human and follow a 90-day plan.",
  },
  "ai-marketing/prompt-injection-ai-security-risks": {
    description: "Learn what prompt injection is, see real public incidents of manipulated AI chatbots, and get questions to ask your dev team before launching an AI agent.",
  },
  "analytics/analytics-101": {
    title: "Analytics 101: Key Terms, Metrics and Goals for Marketers",
    description: "Learn the core analytics vocabulary, including sessions, users and events, how to tell actionable from vanity metrics, and how to set SMART goals for reporting.",
  },
  "analytics/cdp": {
    description: "Understand what a customer data platform is, how tools like Segment, RudderStack and mParticle build unified customer profiles, and common mistakes.",
  },
  "analytics/clean-rooms": {
    title: "Data Clean Rooms: Privacy-Safe Marketing Measurement",
    description: "Learn how data clean rooms like Google Ads Data Hub and Amazon Marketing Cloud enable privacy-safe attribution, with a playbook and common mistakes.",
  },
  "analytics/consent-mode": {
    description: "Understand how consent mode models conversions when users decline cookies, follow a practical setup playbook, and avoid common privacy and tracking mistakes.",
  },
  "analytics/conversion-tracking": {
    title: "Conversion Tracking: Set Up the Events That Matter",
    description: "Learn how to define and capture the conversion events that matter, follow a tracking playbook, and avoid the common mistakes that skew your data.",
  },
  "analytics/dashboards": {
    description: "Learn how to build a marketing dashboard from the few charts that drive decisions: the two dashboard types, a playbook, tool choices and mistakes.",
  },
  "analytics/data-storytelling": {
    title: "Data Storytelling: Turn Marketing Numbers Into Action",
    description: "Learn a three-layer framework for turning raw numbers into narratives that make people act, with building blocks, audience structures and tools.",
  },
  "analytics/ga4-setup": {
    title: "GA4 Setup: Events, Naming and Common Mistakes",
    description: "Set up Google Analytics 4 correctly the first time: follow the playbook, learn the auto-tracked events and standard event names, and avoid mistakes.",
  },
  "analytics/identity-resolution-single-customer-view": {
    description: "Learn how deterministic and probabilistic matching combine touchpoints into one customer profile, and why your matching method carries privacy weight.",
  },
  "analytics/kpis-for-marketers": {
    title: "Marketing KPIs: Which Metrics to Track and How to Set Them",
    description: "Learn what a KPI is, the four KPI categories marketers use, how to set a good KPI, avoid the vanity metric trap and decide how many KPIs to track.",
  },
  "analytics/mmm": {
    description: "Learn how marketing mix modeling gives top-down measurement when bottom-up tracking breaks, how the playbook works, and common mistakes to avoid.",
  },
  "analytics/reverse-etl": {
    title: "Reverse ETL: Sync Warehouse Data to Marketing Tools",
    description: "Learn what reverse ETL is, how to map warehouse fields into marketing tools, and how to check each sync respects consent and suppression rules.",
  },
  "analytics/server-side-tracking": {
    title: "Server-Side Tracking: Setup, Consent and Who Needs It",
    description: "Learn why teams are moving to server-side tracking, how it works, a step-by-step setup, how to handle consent and privacy, and who should implement it now.",
  },
  "analytics/session-recording": {
    title: "Session Recording: Find Friction and Fix Conversion Issues",
    description: "Learn how session recordings work, what they commonly reveal, a workflow from recording to fix, top tools, and the privacy and legal rules to follow.",
  },
  "analytics/utm-tagging": {
    title: "UTM Tagging: The Five Parameters and a Pre-Launch Checklist",
    description: "Learn the five UTM parameters, how the data flows into reports, a pre-launch checklist, how auto-tagging works for paid ads, and common mistakes.",
  },
  "brand-strategy/b2b-brand": {
    title: "B2B Brand Strategy: Build Trust With Business Buyers",
    description: "Learn how familiarity and trust shape which suppliers business buyers consider, with a B2B brand-building process, examples and common mistakes.",
  },
  "brand-strategy/brand-equity": {
    description: "Learn how to measure, value and protect brand equity using the royalty-relief method and a brand strength index, and how to build it durably.",
  },
  "brand-strategy/brand-guidelines-enforcement": {
    description: "Go beyond writing a brand book: learn why brand drift happens and how DAM systems, approval workflows and AI checks enforce guidelines across teams.",
  },
  "brand-strategy/brand-pillars": {
    title: "Brand Pillars: Define 3 to 5 Core Brand Commitments",
    description: "Learn what brand pillars are, why they matter, and a playbook for defining the three to five core commitments that guide brand decisions.",
  },
  "brand-strategy/brand-strategy-101": {
    title: "Brand Strategy 101: The Four-Layer Framework",
    description: "Learn the four-layer brand strategy framework, build a brand strategy document, see real company examples and avoid common mistakes.",
  },
  "brand-strategy/brand-tracking": {
    title: "Brand Tracking: How to Measure Brand Health Over Time",
    description: "Learn how to measure awareness, consideration and preference over time so brand investment shows up in data, with a tracking playbook, examples and mistakes.",
  },
  "brand-strategy/cultural-branding-generations": {
    description: "See how a brand adapts across generations, what Gen Z brand-trust research shows, early signals on Gen Alpha, and what stays constant.",
  },
  "brand-strategy/employer-brand": {
    title: "Employer Brand: How to Build One That Attracts Talent",
    description: "Learn what employer brand is, why it shapes who you can hire and at what cost, and a step-by-step playbook with real company examples.",
  },
  "brand-strategy/global-vs-local-brand": {
    description: "Decide when to standardise a brand globally and when to adapt it locally, using the standardisation spectrum and the CAGE framework.",
  },
  "brand-strategy/naming": {
    title: "Brand Naming: A 6-Step Playbook for Names That Stick",
    description: "Learn how to create a brand name that sticks, scales and survives trademark checks, with a 6-step naming playbook and common mistakes.",
  },
  "brand-strategy/personal-brand-vs-company-brand": {
    description: "Learn when a founder brand works, what risks it carries, and how to build it without hurting the company, including a plan for transition.",
  },
  "brand-strategy/sonic-branding-audio-identity": {
    description: "Learn how chimes, jingles and sound stings build brand recall, and how to design a full sonic identity system instead of just a jingle.",
  },
  "brand-strategy/trademark-brand-protection-basics": {
    description: "Learn why to search before choosing a brand name, what TM and the registered mark really protect, and which brands paid for skipping this.",
  },
  "content/blog-seo-content": {
    title: "Blog SEO Content: Write for Search Intent and Rank",
    description: "Learn to write blog content for search intent without sounding robotic, with a playbook for ranking when many searches never end in a click.",
  },
  "content/content-distribution": {
    title: "Content Distribution: Playbook to Get Content Seen",
    description: "Learn how to distribute content so people actually see it, with a step-by-step playbook, real company examples and common mistakes to avoid.",
  },
  "content/content-moats": {
    title: "Content Moats: Build Content Competitors Can't Copy",
    description: "Learn how proprietary data, original research and surveys create content competitors cannot copy, with a playbook and real company examples.",
  },
  "content/content-partnerships-co-creation": {
    description: "Learn how to vet and structure brand-to-brand content partnerships such as co-hosted webinars, joint research and newsletter swaps.",
  },
  "content/content-strategy": {
    title: "Content Strategy: How to Plan Content That Gets Results",
    description: "Learn what a content strategy is and how to build a short plan that stops your team publishing things nobody asked for, with real examples.",
  },
  "content/content-velocity-with-ai": {
    description: "Build a human-AI content workflow that raises output without hurting quality, with team roles, quality gates, brief templates and governance.",
  },
  "content/editorial-calendar": {
    title: "Editorial Calendar: How to Plan Content That Ships",
    description: "Learn how to build an editorial calendar and a content planning rhythm that ships on time, with a step-by-step playbook and common mistakes.",
  },
  "content/lead-magnets": {
    title: "Lead Magnets: How to Grow an Email List With Real Value",
    description: "Learn how to trade a useful piece of value for an email address, then build the relationship that turns subscribers into buyers.",
  },
  "content/newsletter-strategy": {
    title: "Newsletter Strategy: How to Grow and Monetize One",
    description: "Learn how to build, grow and monetize a newsletter on platforms like Substack, Beehiiv or Kit and own your audience, with a clear playbook.",
  },
  "content/repurposing": {
    title: "Content Repurposing: Turn One Asset Into Many Pieces",
    description: "Learn the pillar-to-atom framework to turn one pillar asset into many pieces across formats and platforms, with a step-by-step pipeline.",
  },
  "content/thought-leadership": {
    title: "Thought Leadership: Build a Point of View That Sells",
    description: "Learn how to build a defensible point of view that influences buyers who are not yet shopping, with a playbook and real company examples.",
  },
  "content/video-content": {
    title: "Video Content Strategy: Short-Form, Long-Form, Funnel",
    description: "Learn how to use short-form and long-form video strategically, set the right production bar and repurpose one shoot into a week of content.",
  },
  "copywriting/ab-testing-copy": {
    title: "A/B Testing Copy: How to Test Headlines, CTAs, Subjects",
    description: "Learn to test headlines, CTAs and email subject lines systematically, using a 5-stage playbook so data, not opinion, drives your copy.",
  },
  "copywriting/ai-human-copy-collaboration": {
    description: "Stop publishing AI's first draft. Learn a 3-phase workflow that uses AI for speed and humans for the insight, voice and judgment in copy.",
  },
  "copywriting/copywriting-101": {
    title: "Copywriting 101: Beginner's Guide Using the AIDA Model",
    description: "Learn the basics of copywriting, why every word must earn its place, and how to apply the AIDA playbook, with real company examples.",
  },
  "copywriting/fascination-bullets": {
    description: "Learn the direct-response technique of curiosity-driven bullets that tease a benefit without giving it away, and how to write them from scratch.",
  },
  "copywriting/microcopy": {
    description: "Learn how the tiny words on buttons, forms and empty states affect completion, with a decision framework and a way to audit your own microcopy.",
  },
  "copywriting/storybrand": {
    title: "StoryBrand Framework: The 7-Part BrandScript Explained",
    description: "Learn Donald Miller's seven-part StoryBrand BrandScript to show what customers want, how your brand helps and what they do next.",
  },
  "copywriting/value-prop-copy": {
    description: "Learn to write a clear value proposition that hooks visitors quickly and sets you apart from competitors, using a 6-step process and a 5-second test.",
  },
  "cro/app-store-in-app-cro": {
    description: "Learn how App Store listing conversion and in-app funnels behave differently from web CRO, plus a testing framework that improves both.",
  },
  "cro/conversion-rate-math": {
    title: "Conversion Rate Math: Formulas, Lift and Revenue Impact",
    description: "Learn to calculate conversion rates, tell relative lift from percentage points, and estimate the effect on revenue and acquisition cost.",
  },
  "cro/cro-cancellation-retention-flows": {
    description: "Learn how to design a cancellation flow that saves leaving customers, and where a real retention offer ends and a flagged dark pattern begins.",
  },
  "cro/cro-for-ai-referred-traffic": {
    description: "Learn how to redesign landing pages, trust signals and measurement for visitors from ChatGPT and Perplexity who skipped the search results page.",
  },
  "cro/cro-research": {
    description: "Learn to use heatmaps, session recordings, surveys and user testing to find why visitors do not convert, and build an evidence-based test backlog.",
  },
  "cro/form-optimization": {
    title: "Form Optimization: Reduce Abandonment, Lift Completions",
    description: "Learn a research-backed playbook for cutting form friction, reducing fields and raising completions, with real company examples.",
  },
  "cro/friction-audit": {
    title: "Friction Audit: Find Where Users Hesitate and Drop Off",
    description: "Learn a 6-step playbook to find every moment that makes users hesitate, slow down or leave your funnel, with real examples and common mistakes.",
  },
  "cro/micro-conversions-assisted-paths": {
    description: "Learn which small actions like email signups or add-to-cart predict a sale, how to score them, and how to optimize the whole path, not the last click.",
  },
  "cro/mobile-cro": {
    description: "Learn why mobile converts below desktop and how to close the gap with a playbook of speed, UX fixes, analytics setup and systematic testing.",
  },
  "cro/progressive-disclosure-cognitive-load": {
    description: "Learn how revealing information in stages reduces cognitive load and lifts conversion, and when hiding complexity starts costing you sales.",
  },
  "cro/social-proof-engineering": {
    description: "Learn six types of social proof, where to place them, how to design review widgets and live signals, and how to test them without losing credibility.",
  },
  "cro/speed-and-cro": {
    title: "Page Speed and CRO: How Load Time Affects Conversions",
    description: "Learn how page load time controls conversion rates, with real company examples and a step-by-step speed optimization playbook.",
  },
  "email/clv": {
    description: "Learn what customer lifetime value is, see a worked real-world example, why it sets limits for your other metrics, and common mistakes to avoid.",
  },
  "email/cold-email": {
    title: "Cold Email for B2B: Deliverability, Copy and Sequences",
    description: "Learn how to run B2B cold email outreach without getting blacklisted, covering deliverability basics, copywriting, follow-up sequences and common mistakes.",
  },
  "email/email-analytics": {
    title: "Email Analytics: The Core Metrics and How to Read Them",
    description: "Learn the seven core email metrics, how to investigate changes in delivery, clicks, conversions and revenue, and how list health affects your results.",
  },
  "email/email-plus-sms-orchestration": {
    description: "Learn when to use email versus SMS, how to sequence both channels, handle separate consent rules, and set frequency caps so customers are not over-messaged.",
  },
  "email/list-building": {
    title: "Email List Building: Get Permission, Not Just Addresses",
    description: "Learn how to build an email list with real permission, from the core playbook and company examples to the common mistakes that lead to a low-quality list.",
  },
  "email/push-notifications": {
    title: "Push Notifications: Web and Mobile Push Marketing Guide",
    description: "Learn how web and mobile push notifications work, why timing matters, and how to build a push playbook that earns attention without driving opt-outs.",
  },
  "email/rfm": {
    title: "RFM Segmentation: Segment Customers by Behavior",
    description: "Learn how recency, frequency and monetary value segment customers by what they do rather than who they are, and how to act on each RFM segment.",
  },
  "email/sms-marketing": {
    title: "SMS Marketing: How to Text Customers Without Losing Them",
    description: "Learn how SMS marketing works, why opt-out costs are high, and how to follow a practical playbook that grows revenue without burning your subscriber list.",
  },
  "email/transactional-emails": {
    title: "Transactional Emails: Types, Examples and Best Practices",
    description: "Learn the difference between service messages and promotions, the main transactional email types, how to write them well, and how to measure their results.",
  },
  "email/welcome-series": {
    title: "Welcome Email Series: How to Design One That Converts",
    description: "Learn how to design a welcome email series that delivers what you promised, uses conditional splits when a subscriber buys, and protects deliverability.",
  },
  "events-experiential/event-budgeting-hidden-costs": {
    description: "Learn which hidden event costs, such as drayage, AV markups, shipping and staff travel, inflate budgets, and use a checklist to catch them early.",
  },
  "events-experiential/event-budgeting-roi": {
    description: "Build a realistic event budget that accounts for costs beyond the sponsorship fee, then measure event ROI against pipeline instead of just leads captured.",
  },
  "events-experiential/event-lead-follow-up": {
    description: "Learn how to score booth leads as hot, warm or cold, why trade-show leads go cold, and how fast to follow up so badge scans turn into real pipeline.",
  },
  "events-experiential/event-marketing-tech-stack": {
    description: "Learn how registration platforms, badge scanners and CRM sync fit together, where integrations drop leads, and how to build a stack that reaches sales.",
  },
  "events-experiential/event-swag-branded-merch": {
    description: "Learn how to judge event swag by cost per impression, when sustainable merch is worth the premium, and what kinds of branded items generate organic buzz.",
  },
  "events-experiential/field-marketing": {
    description: "Learn how field marketing differs from centralized corporate events, how to scale regional programs with quality intact, and how to prove pipeline impact.",
  },
  "events-experiential/user-conference-strategy": {
    description: "Decide whether to build your own user conference or sponsor others, learn the multi-year investment curve, and see what justifies the cost once you commit.",
  },
  "events-experiential/vip-experience-design": {
    description: "Learn how to design a top-tier VIP and executive experience with lounges, concierge and curated meetings, without making other attendees feel second-class.",
  },
  "fundamentals/5cs-framework": {
    title: "The 5 Cs Framework: Situational Analysis for Marketing",
    description: "Learn the 5 Cs of situational analysis: Customer, Company, Competitors, Collaborators and Context, and how to use them to ground your marketing strategy.",
  },
  "fundamentals/abm-fundamentals": {
    description: "Learn how account-based marketing flips the funnel, the three ABM tiers, how to build a target account list, and which channels and metrics matter most.",
  },
  "fundamentals/aida-funnel": {
    description: "Learn the four AIDA stages, why the funnel narrows, how brands like Dollar Shave Club applied it, and how to use AIDA to plan your own campaigns.",
  },
  "fundamentals/branding": {
    description: "Learn the difference between a brand, a brand identity and a logo, how the three layers connect, and a process for building a brand without common mistakes.",
  },
  "fundamentals/buyer-personas": {
    description: "Learn how to build buyer personas that drive real marketing decisions, what goes wrong with fluffy personas, and how the quote test keeps them grounded.",
  },
  "fundamentals/customer-journey": {
    title: "Customer Journey Mapping: Stages and How to Map Yours",
    description: "Learn the five customer journey stages, the questions buyers ask at each one, why the messy middle is not linear, and a five-step method to map your own.",
  },
  "fundamentals/flywheel": {
    description: "Learn why HubSpot moved from the funnel to the flywheel, how momentum and friction work, how to build your own flywheel, and which metrics to track.",
  },
  "fundamentals/go-to-market-strategy": {
    description: "Learn what a go-to-market strategy is, the four GTM motions (PLG, SLG, marketing-led, channel-led), how to pick one, and the sequencing mistakes to avoid.",
  },
  "fundamentals/jtbd": {
    title: "Jobs To Be Done (JTBD): Sell the Job, Not the Demographic",
    description: "Learn the Jobs To Be Done framework, the three job layers, how to run JTBD interviews, and how to apply the customer's job to your marketing funnel.",
  },
  "fundamentals/marketing-math": {
    description: "Learn the four formulas every marketer needs, CAC, LTV, ROAS and payback, how they work together, and see a worked example plus the mistakes to avoid.",
  },
  "fundamentals/positioning": {
    title: "Marketing Positioning: Why 'Different' Beats 'Better'",
    description: "Learn how positioning works, how to choose your category and frame of reference, why 'better' loses to 'different', and how to run the 'Only' test.",
  },
  "fundamentals/pricing-psychology": {
    title: "Pricing Psychology: Anchoring, Decoys and Charm Pricing",
    description: "Learn five pricing psychology levers, including anchoring, the decoy effect and charm pricing, plus a value ladder and a checklist for quick conversion wins.",
  },
  "fundamentals/product-market-fit": {
    title: "Product-Market Fit: Signals, Pyramid and How to Measure It",
    description: "Learn the signals of product-market fit, how the discovery loop and Dan Olsen's PMF pyramid work, and practical ways to measure if customers would miss you.",
  },
  "fundamentals/stp": {
    description: "Learn how segmentation, targeting and positioning work together, the main ways to segment a market, how to pick the segment you can win, and common mistakes.",
  },
  "fundamentals/strategy-vs-tactics": {
    title: "Marketing Strategy vs. Tactics: How to Tell the Difference",
    description: "Learn how to tell marketing strategy from tactics, why mixing them up derails plans, and how to turn a tactic request into a real plan with clear goals.",
  },
  "fundamentals/value-proposition": {
    description: "Learn what a value proposition is, the four levels from vague to specific, real examples, common mistakes, and how to write a clear first draft of your own.",
  },
  "growth/community-led-growth": {
    description: "Learn how to build community-led growth flywheels, run champion programs, score community-qualified leads, and measure community's dark funnel impact.",
  },
  "growth/engagement-loops": {
    title: "Engagement Loops: Self-Reinforcing Retention Cycles",
    description: "Learn how engagement loops replace paid re-acquisition by compounding retention, with a step-by-step playbook, company examples and mistakes to avoid.",
  },
  "growth/growth-loops": {
    title: "Growth Loops: Design Self-Reinforcing Growth Systems",
    description: "Learn why funnels run out while growth loops compound, how to design a loop that turns this week's users into next week's, and the mistakes teams make.",
  },
  "growth/growth-team-operating-cadence": {
    description: "Learn the weekly rhythm that turns a prioritized backlog into shipped experiments, why cadence beats headcount, and how to avoid common cadence failure modes.",
  },
  "growth/localization-for-growth": {
    description: "Learn how growth teams choose which markets to enter, what needs localizing beyond language, and why weak localization sinks expansions that looked promising.",
  },
  "growth/network-effects": {
    title: "Network Effects: Types, Examples and How They Work",
    description: "Learn how network effects make a product more valuable with each user, the four main types, the three-stage model, real company examples and common mistakes.",
  },
  "growth/referral-programs": {
    title: "Referral Programs: How to Design and Launch One",
    description: "Learn how to design, launch and optimize a referral program that turns existing customers into a steady acquisition channel, and which mistakes to avoid.",
  },
  "growth/two-sided-marketplaces": {
    description: "See how marketplaces like Airbnb, Uber and Amazon connect two user groups, why the cold-start problem is hard, and which tactics help solve it.",
  },
  "legal-compliance/ai-training-data-copyright-marketing": {
    description: "Understand the copyright risks of AI-generated marketing assets, what current litigation means, and how indemnification clauses and provenance can protect you.",
  },
  "legal-compliance/biometric-location-privacy-marketing": {
    description: "Learn how biometric data, facial recognition and location-based targeting fall under strict privacy laws, and what a compliant marketing program looks like.",
  },
  "legal-compliance/coppa-marketing-to-children": {
    description: "Learn what triggers COPPA, how verifiable parental consent works, and how ad targeting trips up brands that market to children under 13.",
  },
  "legal-compliance/health-wellness-marketing-claims": {
    description: "Learn how FTC and FDA rules govern health and supplement claims, how much substantiation you need, and why influencer claims still make the brand liable.",
  },
  "legal-compliance/influencer-disclosure-law": {
    description: "Learn what counts as a material connection under FTC rules, how to write disclosures that hold up, and why brands are liable when influencers fail to disclose.",
  },
  "legal-compliance/international-marketing-compliance": {
    description: "Running campaigns in the EU, UK and Canada takes more than GDPR. Learn how ad standards bodies, language rules and local law change what you can say.",
  },
  "legal-compliance/ip-for-marketers": {
    description: "Learn how copyright, trademark and fair use apply to images, music, video and competitor references, plus where AI-generated content stands legally.",
  },
  "legal-compliance/marketing-contracts-basics": {
    description: "Learn the marketing contract clauses that decide who owns the work and who pays when things go wrong: scope, usage rights, indemnification and termination.",
  },
  "legal-compliance/marketing-law-101": {
    description: "Get a map of the legal areas every marketer touches, from truthful advertising and data privacy to IP and contracts, and learn when to involve a lawyer.",
  },
  "legal-compliance/native-advertising-disclosure": {
    description: "Learn how FTC guidance treats native ads and advertorials, what makes a 'Sponsored' label valid, and how to check your content before launch.",
  },
  "legal-compliance/sms-tcpa-compliance": {
    description: "Learn how the Telephone Consumer Protection Act governs marketing texts, when written consent is required, and what the 2025 opt-out changes mean for SMS.",
  },
  "marketing-leadership/building-hiring-marketing-team": {
    description: "Learn which marketing role to hire first at each stage, how to write job descriptions that attract the right people, and which interviews predict performance.",
  },
  "marketing-leadership/first-90-days-cmo": {
    description: "Plan your first 90 days as a new CMO or VP Marketing: balance listening with quick wins, audit team and stack first, and avoid mistakes that burn trust.",
  },
  "marketing-leadership/freelance-consulting-marketer": {
    description: "Learn the real tradeoffs of going independent as a marketer, how to price consulting work with retainers, and how to win your first clients.",
  },
  "marketing-leadership/managing-up-marketing": {
    description: "Learn to turn MQLs, CAC and brand lift into revenue language leadership cares about, and how to answer 'marketing can't prove ROI' without getting defensive.",
  },
  "marketing-leadership/marketing-crisis-leadership": {
    description: "Learn how a marketing leader's role shifts during a company crisis, what to say to your team, and how to protect morale and rebuild trust afterward.",
  },
  "marketing-leadership/marketing-portfolio": {
    description: "Learn what belongs in a marketing portfolio, how to write case studies when work is under NDA, and how to match the format to your discipline.",
  },
  "marketing-leadership/personal-brand-marketing-leader": {
    description: "Learn why a public presence is expected of marketing leaders, how it helps recruiting and closing deals, and how to build one without it eating your calendar.",
  },
  "mental-models/circle-of-competence": {
    title: "Circle of Competence: Know Where Your Expertise Ends",
    description: "Learn how to map your circle of competence, avoid betting budget beyond it, and expand your expertise honestly, so you dodge the costliest marketing mistakes.",
  },
  "mental-models/hanlons-razor": {
    description: "Learn why the angry customer, aggressive competitor or difficult email is usually confusion, not malice, and how to check before you escalate.",
  },
  "mental-models/incentive-design-marketing": {
    description: "Use Charlie Munger's incentive principle to see why sales comp, agency fees and affiliate payouts breed unwanted behavior, and how to design better ones.",
  },
  "mental-models/occams-razor-marketing": {
    description: "Learn why the simplest explanation for campaign performance is usually right, and how to check the obvious cause before building elaborate theories.",
  },
  "mental-models/pareto-and-constraints": {
    description: "Learn how the Pareto Principle and Theory of Constraints work together to show where your next marketing dollar and hour should go, in two simple passes.",
  },
  "mental-models/via-negativa": {
    description: "Learn Taleb's via negativa for marketing: why cutting a weak channel is often safer than adding one, and a simple audit-and-cut framework to apply it.",
  },
  "mental-models/writing-to-think": {
    title: "Writing to Think: Sharper Marketing Strategy Through Prose",
    description: "Learn why writing exposes the holes in your reasoning before the market does, and how a simple prose test sharpens your marketing strategy.",
  },
  "paid-ads/ad-copy-frameworks": {
    title: "Ad Copy Frameworks: PAS, AIDA and the 4 Us Explained",
    description: "Learn the PAS, AIDA and 4 Us ad copy frameworks, how to choose the right one for each ad format, and how to A/B test frameworks against each other.",
  },
  "paid-ads/ai-max-broad-match": {
    description: "Learn how Google AI Max and broad match changed search advertising, how to structure campaigns, when to choose AI Max over standard Search, and what to avoid.",
  },
  "paid-ads/apple-search-ads": {
    title: "Apple Search Ads: A Guide to App Store Advertising",
    description: "Learn how Apple Search Ads works, how to structure campaigns, use custom product pages, optimize bids, and why the channel holds up under iOS privacy changes.",
  },
  "paid-ads/audio-ads": {
    title: "Audio Advertising: Podcast and Streaming Audio Ads",
    description: "Learn how podcast, Spotify and streaming audio ads work, how they are bought, what makes them effective, and the common mistakes advertisers should avoid.",
  },
  "paid-ads/bidding-strategies": {
    title: "Bidding Strategies: Manual CPC, tCPA, tROAS and More",
    description: "Learn when to use manual CPC, target CPA, target ROAS and Max Conversions, how the learning period works, and how to switch strategies step by step.",
  },
  "paid-ads/creative-testing": {
    title: "Creative Testing for Paid Ads: A Systematic Approach",
    description: "Learn why creative is the biggest lever in paid ads, what to test first, how to run the testing process, and the mistakes that waste ad budget.",
  },
  "paid-ads/creator-ugc-ads": {
    description: "Learn when to use UGC versus influencer marketing, how to source creator content at scale, and how to run a fair test against polished branded creative.",
  },
  "paid-ads/ctv-ott-ads": {
    description: "Learn how connected TV and streaming ads are bought, how to run your first CTV campaign, why FAST channels are a good entry point, and what wastes budget.",
  },
  "paid-ads/demand-gen-campaigns": {
    description: "Learn how Google Demand Gen campaigns work across YouTube, Gmail and Discover, how to set up audiences, creative and bidding, and how they differ from PMax.",
  },
  "paid-ads/first-party-data-activation": {
    description: "Learn how to turn CRM data into targeting with Customer Match, Meta Conversions API and Enhanced Conversions, including hashing rules and setup steps.",
  },
  "paid-ads/google-shopping-pmax": {
    description: "Learn how Google Shopping and Performance Max work, why your product feed is the real creative, and what you control versus what the algorithm controls.",
  },
  "paid-ads/linkedin-ads": {
    title: "LinkedIn Ads: Formats, Targeting and B2B Campaign Setup",
    description: "Learn the main LinkedIn ad formats, how campaign structure and targeting work, why costs run high, and the common mistakes B2B advertisers should avoid.",
  },
  "paid-ads/mmm-vs-mta": {
    title: "MMM vs MTA: Which Attribution Model to Trust",
    description: "Compare marketing mix modeling and multi-touch attribution, see how each works, and learn when to use each one to measure ad performance.",
  },
  "paid-ads/native-advertising": {
    title: "Native Advertising: Outbrain, Taboola and Sponsored Content",
    description: "Learn how native ads and sponsored content blend into a platform's look and feel, how they work on networks like Outbrain and Taboola, and what to avoid.",
  },
  "paid-ads/paid-ads-101": {
    title: "Paid Ads 101: Auctions, Bids, Clicks and ROAS Explained",
    description: "Learn the core vocabulary of paid advertising, how ad auctions work, and how to read key metrics and unit economics like ROAS before you spend.",
  },
  "paid-ads/reddit-ads": {
    title: "Reddit Ads: Formats, Targeting and Common Mistakes",
    description: "Learn how Reddit Ads works, which ad formats and community targeting to use, and the common mistakes that sink campaigns on this platform.",
  },
  "paid-ads/retargeting": {
    title: "Retargeting Ads: Win Back Visitors Who Didn't Convert",
    description: "Learn how retargeting works, which audience segments to build, how dynamic retargeting runs, and how to manage ad frequency without annoying people.",
  },
  "paid-ads/tiktok-ads": {
    title: "TikTok Ads: Formats, Spark Ads and Creative Hooks",
    description: "Learn how TikTok ads differ from other paid social, which formats to run, how the auction works, and how to build a strong creative hook.",
  },
  "paid-ads/youtube-ads": {
    title: "YouTube Ads: Formats, Targeting and Creative Framework",
    description: "Learn the four YouTube ad formats, how the auction and targeting work, and how to structure creative and audiences from cold to hot.",
  },
  "pr-communications/community-relations-pr": {
    description: "Learn how PR for local government, neighborhood groups and regional press differs from trade press, and why retail and real estate brands need it.",
  },
  "pr-communications/crisis-pr-media-response": {
    description: "Learn the media-facing crisis rules: name one spokesperson, draft holding statements early, and handle reporter calls without making things worse.",
  },
  "pr-communications/investor-relations-pr": {
    description: "Learn how investor relations differs from consumer and trade press PR, who it serves, and how the two overlap as a company nears an IPO or raise.",
  },
  "pr-communications/podcast-pr-strategy": {
    title: "Podcast PR: Guest Booking and Branded Show Strategy",
    description: "Learn how to book executives as podcast guests, why trust matters more than reach, and when launching your own branded show is worth the bet.",
  },
  "product-marketing/ai-tools-for-pmms": {
    description: "Learn how product marketers use AI for competitive intel, win-loss synthesis, messaging drafts and sales content, and where human judgment must stay in charge.",
  },
  "product-marketing/beta-programs": {
    title: "Beta Programs: Turn Early Access Into Launch Momentum",
    description: "Learn how to structure a beta program that builds advocates, creates social proof, and lowers the risk of your public product launch.",
  },
  "product-marketing/competitive-intel": {
    description: "Learn how to build a repeatable competitive intelligence system that gathers, processes and shares rival insights so sales and product teams stay ahead.",
  },
  "product-marketing/launches": {
    title: "Product Launch Tiers: Match Effort to Launch Impact",
    description: "Learn how to tier product launches by strategic impact, then scale effort, budget and channels so big launches land and small releases stay lean.",
  },
  "product-marketing/pmm-metrics-scorecards": {
    description: "Learn how to build a product marketing scorecard that proves business impact to skeptical executives, covering win rate, enablement adoption and launch quality.",
  },
  "product-marketing/pmm-org-models": {
    description: "Learn the centralized, embedded and hybrid product marketing org models, with company examples and a decision framework for choosing the right fit.",
  },
  "product-marketing/positioning-doc": {
    title: "Positioning Document: How to Write One That Aligns Teams",
    description: "Learn how to write the internal positioning doc that aligns every team on what your product is, who it is for, and why buyers should pick it.",
  },
  "product-marketing/renewal-marketing": {
    description: "Learn why getting a customer to renew is a different messaging problem than upselling, and how to time the conversation and prove value delivered.",
  },
  "product-marketing/sales-enablement": {
    title: "Sales Enablement: Battlecards, Decks and Training",
    description: "Learn how product marketers arm sales teams with battlecards, decks and training, and which deliverables and playbook steps help win deals.",
  },
  "product-marketing/vertical-saas-gtm": {
    description: "Learn why vertical SaaS needs a different go-to-market playbook than horizontal software: building industry trust, long sales cycles and trade channels.",
  },
  "psychology/attention-neuroscience": {
    description: "Learn how the brain processes scrolling feeds: pre-attentive cues, scan patterns, cognitive load and emotional salience, and apply them to ads and pages.",
  },
  "psychology/cognitive-biases": {
    description: "Learn the mental shortcuts that drive purchase decisions, including the seven biases marketers use most, with brand case studies and ethical guardrails.",
  },
  "psychology/digital-dopamine-design": {
    description: "Learn how dopamine rewards anticipation, how variable rewards drive engagement, and four rules for ethical design that protects long-term brand trust.",
  },
  "psychology/emotion-vs-logic": {
    description: "Learn why people decide emotionally and rationalize afterward, how marketers apply it in campaigns, and where the approach backfires or turns unethical.",
  },
  "psychology/endowment-effect": {
    title: "Endowment Effect: Why Ownership Raises Perceived Value",
    description: "Learn how the endowment effect makes people value what feels theirs, how free trials and guarantees use it, and where persuasion becomes manipulation.",
  },
  "psychology/habit-loops": {
    description: "Learn Charles Duhigg's cue, routine and reward loop, how products become habits, and how marketers can apply it ethically without crossing the line.",
  },
  "psychology/ikea-effect": {
    title: "IKEA Effect: Why Co-Creation Increases Perceived Value",
    description: "Learn why people overvalue what they helped create, how to use co-creation in marketing, and the common mistakes that make it backfire.",
  },
  "psychology/loss-aversion": {
    title: "Loss Aversion: Kahneman's Principle for Marketers",
    description: "Learn why losses feel stronger than equal gains, how free trials and copy apply loss aversion, and how to use it ethically with a copywriting checklist.",
  },
  "psychology/peak-end-rule": {
    title: "Peak-End Rule: Design Experiences People Remember",
    description: "Learn why people judge an experience by its emotional peak and its ending, how marketers apply the peak-end rule, and where it backfires.",
  },
  "psychology/psychology-101": {
    description: "Learn why human psychology matters more than channel tactics, how core principles work in marketing, and how to apply them ethically from day one.",
  },
  "psychology/status-belonging-identity": {
    description: "Learn how status, belonging and identity motivate buyers, why brands become tribes in luxury and B2C, and how to apply these drivers ethically.",
  },
  "psychology/storytelling-psychology": {
    description: "Learn how narrative transportation works, why stories move people to feel rather than judge, and how to use storytelling in marketing ethically.",
  },
  "psychology/system-1-system-2": {
    description: "Learn Kahneman's fast and slow thinking modes, which one drives most buying decisions, and how marketers design for both without being deceptive.",
  },
  "psychology/trust-and-credibility-signals": {
    description: "Learn the three dimensions of trust: competence, integrity and benevolence, plus how specificity, vulnerability and visual cues build credibility.",
  },
  "seo/agentic-commerce-seo": {
    description: "Learn how to prepare product data and schema for AI shopping agents that search and compare, plus a realistic view of how far adoption has come.",
  },
  "seo/content-decay-refresh": {
    description: "Learn why ranking pages lose traffic over time, how to find decaying content in Search Console, and what a real refresh involves beyond changing the date.",
  },
  "seo/core-web-vitals": {
    title: "Core Web Vitals: LCP, INP and CLS Explained for Marketers",
    description: "Learn what LCP, INP and CLS measure, how Google collects the data, why marketers should care, and which fixes to prioritize for each metric.",
  },
  "seo/eeat": {
    title: "E-E-A-T Explained: Experience, Expertise, Trust",
    description: "Learn what each letter of E-E-A-T means, why it matters most for YMYL topics, and practical ways to build trust signals, plus mistakes to avoid.",
  },
  "seo/entity-seo": {
    description: "Learn why Google ranks entities rather than just keywords, how it builds an entity record, and the steps to establish your brand as one.",
  },
  "seo/how-search-works": {
    description: "Understand how search engines crawl, index and rank pages, the three stages every page must pass, and the common mistakes that block them.",
  },
  "seo/internal-linking": {
    description: "Learn how internal links pass relevance, how to build a topic cluster site architecture, write anchor text and avoid common linking mistakes.",
  },
  "seo/international-seo": {
    title: "International SEO: hreflang, URL Structure and Localization",
    description: "Learn how to choose between ccTLDs, subdomains and subfolders, set up hreflang tags, and localize rather than just translate your content for global search.",
  },
  "seo/link-building": {
    description: "Learn what makes a backlink valuable, follow a link building playbook with outreach basics, and avoid the mistakes that risk a penalty.",
  },
  "seo/local-seo": {
    title: "Local SEO: How to Rank in the Map Pack and Near Me",
    description: "Learn the factors Google uses to rank local results and the four pillars of local SEO, with a step-by-step process to win map pack and near me searches.",
  },
  "seo/on-page-seo": {
    title: "On-Page SEO: Titles, Headings and Content Optimization",
    description: "Learn the on-page signals you control, from title tags and headings to content depth and internal links, plus how E-E-A-T fits in and common mistakes.",
  },
  "seo/programmatic-seo": {
    title: "Programmatic SEO: How to Build Pages at Scale Safely",
    description: "Learn how database-driven pages work, which keyword patterns suit them, how companies use them, and how to add a quality gate that keeps Google on side.",
  },
  "seo/schema-structured-data": {
    description: "Learn how schema markup helps search engines understand your pages, which types matter most, how to avoid common errors and earn rich results.",
  },
  "seo/search-intent": {
    title: "Search Intent: The 4 Types and How to Match Them",
    description: "Learn the four types of search intent, how to identify intent before you write, and why a mismatch quietly hurts rankings even on well-written pages.",
  },
  "seo/technical-seo": {
    title: "Technical SEO: Crawlability, Indexing and Site Speed",
    description: "Learn the pillars of technical SEO: how Googlebot crawls your site, sitemaps, robots.txt, canonicals, Core Web Vitals, HTTPS, and a practical checklist.",
  },
  "seo/voice-search-seo": {
    title: "Voice Search SEO: How to Optimize for Spoken Queries",
    description: "Learn how voice search differs from typed search, how to optimize for conversational queries and local voice searches, and use a snippet block template.",
  },
  "seo/zero-click-search": {
    title: "Zero-Click Search: What It Is and How to Still Win",
    description: "Learn what zero-click searches are, why they matter to your business, and how to earn visibility through SERP features and track results without clicks.",
  },
  "social/community-building": {
    title: "Community Building: How to Grow a Brand Community",
    description: "Learn why community is a core marketing channel and follow a step-by-step plan to define its purpose, pick a platform, seed members and keep it engaged.",
  },
  "social/instagram": {
    title: "Instagram Marketing: Reels, Carousels and Stories",
    description: "Learn how to use Reels, carousels and Stories together as a format strategy to reach new audiences on Instagram, with real brand examples and mistakes to avoid.",
  },
  "social/organic-vs-paid": {
    description: "Learn what organic and paid social each do best, how to build a hybrid strategy that uses both, and the common mistakes teams make when splitting budget.",
  },
  "social/pinterest": {
    title: "Pinterest Marketing: SEO-Driven Pins, Boards and Ads",
    description: "Learn how Pinterest differs from other social platforms, then set up a business account, build boards, create SEO-first pins and use shopping features and ads.",
  },
  "social/reddit-marketing": {
    title: "Reddit Marketing: How to Earn Trust and Drive Traffic",
    description: "Learn how to market on Reddit without getting banned: earn trust in communities, follow the playbook for organic and paid ads, and avoid common mistakes.",
  },
  "social/social-listening": {
    title: "Social Listening: Track Mentions, Sentiment and Crises",
    description: "Learn how social listening turns online conversations into product insights, sentiment tracking and early crisis warnings, with a playbook and common mistakes.",
  },
  "social/threads": {
    title: "Threads Marketing: How to Build Reach on Meta Threads",
    description: "Learn how the Threads algorithm rewards replies and personal voices over brand broadcasting, and follow a playbook to build reach, with examples and mistakes.",
  },
  "social/tiktok": {
    title: "TikTok Marketing: Hooks, Edits and the For You Page",
    description: "Learn how to win the For You Page with strong hooks, native edits, trending sounds and search-first content, with real company examples and mistakes to avoid.",
  },
  "social/x-twitter": {
    title: "X (Twitter) Marketing: Grow an Audience with Replies",
    description: "Learn how to build a compounding audience on X using niche focus, text-first posts and the reply game, with real company examples and common mistakes.",
  },
  "social/youtube": {
    title: "YouTube Marketing: Build Videos That Compound Over Time",
    description: "Learn why a single YouTube video can keep driving traffic and revenue for years, and follow a playbook for planning, publishing and avoiding common mistakes.",
  },
  "tools/ahrefs-semrush": {
    title: "Ahrefs vs Semrush: Which SEO Tool Should You Choose?",
    description: "Compare Ahrefs and Semrush on core features, pricing and workflow, learn how to use them together, and decide which one fits your role and budget.",
  },
  "tools/analytics-tools": {
    description: "Compare ten analytics tools, including GA4, Mixpanel, Amplitude, Hotjar and Looker, to see what each is built for and how to avoid common setup mistakes.",
  },
  "tools/clay-for-marketers": {
    description: "Learn how Clay's waterfall enrichment, AI columns and signal-based outbound work, how credits are priced, and which three tables to build first.",
  },
  "tools/content-marketing-tools": {
    description: "Explore ten content marketing tools across research, writing and distribution, learn how to assemble a working stack, and avoid common tool mistakes.",
  },
  "tools/crm-basics": {
    title: "CRM Basics: What a CRM Is and How to Start for Free",
    description: "Learn what a CRM does, the main types and popular options, how to set up your first one in a day on a zero budget, and why rollouts stall.",
  },
  "tools/design-tools": {
    description: "Compare ten design tools, including Canva, Figma and Adobe Express, to find creative options for non-designers and learn how to avoid common mistakes.",
  },
  "tools/free-tools-stack": {
    description: "Learn how to run a full marketing operation on free tiers, which free tools cover each job, and the common mistakes that make a zero-budget stack fall apart.",
  },
  "tools/growth-tools": {
    description: "Compare ten growth and automation tools, including Zapier, Make, n8n, HubSpot and Intercom, and learn how to automate your funnel without common mistakes.",
  },
  "tools/mailchimp-klaviyo": {
    title: "Mailchimp vs Klaviyo: Which Email Platform Fits You?",
    description: "Compare Mailchimp and Klaviyo on data use, features and performance, see how real companies use them, and follow steps to choose and set up the right one.",
  },
  "tools/optimizely-vwo": {
    title: "Optimizely vs VWO: A/B Testing Tools Compared",
    description: "Learn the core A/B testing concepts, compare Optimizely and VWO side by side, and decide which tool suits a mid-market or enterprise team.",
  },
  "tools/paid-ads-tools": {
    description: "Compare ten paid ads tools, including Google Ads Editor, Meta Ads Manager, Semrush and SpyFu, and learn how to use them in a playbook while avoiding mistakes.",
  },
  "tools/revenue-intelligence-tools": {
    description: "Learn how Gong, Chorus and Clari analyze sales calls and pipeline data, and how marketers use them to refine messaging, battle cards and campaign themes.",
  },
  "tools/seo-tools": {
    title: "Top 10 SEO Tools: Which One Answers Which Question",
    description: "Learn which of ten SEO tools, from Ahrefs and Semrush to Search Console, answers which question, what each costs, and where to start for free.",
  },
  "tools/social-media-tools": {
    description: "Compare ten social media tools for scheduling, analytics and listening, learn how to pick the stack that fits your team, and avoid common tool mistakes.",
  },
  "tools/tools-stack-by-stage": {
    description: "See how your marketing tool stack should change from solo founder to seed, Series B and enterprise, and learn the signs that you have outgrown yours.",
  },
};

/** The override for a canonical lesson id (`sourceCategory/slug`), if any. */
export function lessonSeo(sourceCategory: string, slug: string): LessonSeo | undefined {
  return LESSON_SEO[`${sourceCategory}/${slug}`];
}
