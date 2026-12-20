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
};

/** The override for a canonical lesson id (`sourceCategory/slug`), if any. */
export function lessonSeo(sourceCategory: string, slug: string): LessonSeo | undefined {
  return LESSON_SEO[`${sourceCategory}/${slug}`];
}
