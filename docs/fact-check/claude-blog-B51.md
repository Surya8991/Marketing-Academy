# Claude Blog fact-check · Batch 51

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines describe the pre-edit text.

21 claim groups. Verified (V) 2 · Paraphrase (P) 8 · Weak (W) 0 · Not found or mismatched (N) 4 · Rejected source (R) 3 · Unverified (U) 4.

## growth/ai-experiment-design

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 32,35 | Whatnot rose to about 400 experiments annually | P | 0.8 | what | Vendor reports annualized volume after warehouse-native adoption. |
| 40,42 | Optimizely’s calculator is AI-powered and 10x faster | N | 0.0 | calc | Docs describe a calculator powered by the platform stats engine and list baseline and minimum effect inputs. Removed timing and AI characterization. |
| 58,60,62,64 | For p=.08, fixed additional sample or days needed, and AI classifies signal versus noise reliably | P | 0.8 | asa | Preserved hypothetical 0.05 comparison. Removed unsupported sample/duration and delegated inference. |
| 77,80 | Ancestry annual test volume went from 70 to 600 as team grew 4 to 25 | V | 1.0 | anc | Vendor reports both figures. |
| 143,153 | AI saves 80% and 60% win-rate parity sets an adoption threshold | U | N/A | - | Removed unsupported productivity and win quotas. |

## growth/onboarding

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 9,13,14,15,16,17,27,29,33,34,35,36,40,176,193,200,203,204 | Activation, churn, conversion and time-to-value universal benchmarks | R | 0.0 | agile | Roundups do not supply comparable treatment and populations. Added scoped Amplitude observed relationship without causal claim. |
| 38,181 | Userpilot 10.1% median checklist completion across 188 firms | N | 0.0 | pilot | The opened study page does not contain that number. Removed the generalized limit. |
| 59,62 | Slack 93% paid conversion after 2,000 messages and causal redesign | R | 0.0 | idea | Editorial retelling lacks a primary denominator and design comparison. Removed. |
| 90,184 | Each extra field drops 10% of remaining signup volume | U | N/A | - | Replaced with a measurement plan. |
| 141,143,149,158,161 | Duolingo reduced churn 47%, Calendly gets value in 60–90 seconds | R | 0.0 | walkthrough | Walkthrough illustrates the first useful actions, without validated churn or timed population estimates. |

## paid-ads/tiktok-ads

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 26,39,42,50,63,66,131,132,133,134,135,136,138 | Platform conversion, ad revenue, trust, attribution and price benchmarks | U | N/A | - | Removed unsupported commercial estimates and the unreachable brand case. |
| 77 | Spark Ads outperform by 142% and merit an 80% budget allocation | P | 0.8 | spark | Docs confirm promoted organic posts, approval, and attribution mechanics. Removed cross-campaign claim and allocation quota. |
| 146 | Vestiaire achieved 17.5% conversion and 50% lower CPI | P | 0.8 | vest | Replaced with a distinct official carousel case and scoped reported 23% cost per session reduction. |
| 152 | Clinique grew conversion rate 441% because of Spark Ads | P | 0.8 | clinique | The official case describes a multi-format campaign and 441% lift. Removed single-format attribution. |
| 168,171 | BARDI 94% conversion uplift, 450 purchases and 42,000 views | N | 0.0 | bardi | Original link redirects to broad case directory. Removed. |
| 184,192 | Metrics include standard three-second hook and universal breakpoints for creative fatigue | N | 0.0 | video | TikTok documents two-second views and several other measurements, without those fatigue rules. |

## social/pinterest

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 7 | First billion-dollar quarter was Q3 2025 with $1.049B, 600M MAU | P | 0.8 | pins | Investor release identifies Q4 2024 as the first, with $1.154B. Kept verified milestone rather than mixing periods. |
| 7,26,38,145,189,191,193,203,204 | Broad purchase intent, engagement, CPA, size minimum, anonymous brand performance, and KPI targets | U | N/A | - | Removed unsupported estimates and comparisons. |
| 69 | 2:3 and 1000×1500 standard image recommendation | V | 1.0 | specs | Limited to standard image ads and removed text-overlay percentage. |
| 131,134 | Dorko 25x and 35% order value in vendor case | P | 0.8 | evolut | Retained as reported combined campaign results. |
| 14,157,160,181,241 | CAPI gives universal 28% tracking gain; Stradivarius matched conversions up 82% | P | 0.8 | stra | Pinterest reports 82% more purchases and 28% lower CPA in the specific case. Removed blanket measurement and cost inference. |

## Evidence

| ID | Tier | Opened source | Short excerpt |
| --- | --- | --- | --- |
| what | T1 | [Statsig Whatnot case](https://www.statsig.com/customers/whatnot) | “Whatnot goes from 0 to 400 annual experiments” |
| calc | T1 | [Optimizely calculator](https://www.optimizely.com/tools/sample-size-calculator) | “Powered by Optimizely Experimentation's stats engine.” |
| asa | T1 | [ASA on p-values](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf) | “Scientific conclusions and business or policy decisions should not be based only on whether a p-value passes a specific threshold.” |
| anc | T1 | [Statsig Ancestry case](https://www.statsig.com/customers/ancestry) | “experiments per year and growing, up from 70 manual experiments per year before Statsig” |
| agile | T4 | [Agile Growth Labs benchmarks](https://agilegrowthlabs.com/blog/user-activation-rate-benchmarks-2025) | “the activation rate typically hovers around 37.5%, with a median of 37%” |
| amp | T1 | [Amplitude activation analysis](https://amplitude.com/blog/time-to-value-drives-user-retention) | “correlation between strong seven-day activation and strong three-month retention” |
| pilot | T1 | [Userpilot benchmark page](https://userpilot.com/blog/saas-average-conversion-rate/) | “SaaS Average Free Trial Conversion Rate” |
| idea | T4 | [IdeaPlan case retelling](https://www.ideaplan.io/case-studies/slack-product-led-growth) | “Slack's 2,000-Message Activation Metric Explained” |
| walkthrough | T4 | [Userpilot walkthrough](https://userpilot.com/blog/onboarding-ux-examples/) | “you immediately understand what the product does and how to use it” |
| spark | T1 | [TikTok Spark Ads](https://ads.tiktok.com/resources/help/article/spark-ads?webview=1) | “Publish ads using organic posts made by other creators (with their authorization)” |
| vest | T1 | [TikTok Vestiaire case](https://ads.tiktok.com/business/fr/inspiration/vestiairecollective-france?redirected=1) | “we observed a -23% in terms of cost per session” |
| clinique | T1 | [TikTok Clinique account](https://ads.tiktok.com/business/fr/blog/maximise-tiktoks-capabilities-across-the-funnel) | “une augmentation de 441 % du taux de conversion” |
| bardi | T1 | [TikTok case directory redirect](https://ads.tiktok.com/business/en-US/inspiration/bardi-smart-home) | “Case Studies: Success Stories and Inspirational Brand Results” |
| video | T1 | [TikTok video-play metrics](https://ads.tiktok.com/resources/help/article/video-play?lang=en) | “Number of times your video starts playing for at least 2 seconds in an impression session.” |
| pins | T1 | [Pinterest financial release](https://investor.pinterestinc.com/news-and-events/press-releases/press-releases-details/2025/Pinterest-Announces-Fourth-Quarter-and-Full-Year-2024-Results-Delivers-First-Billion-Dollar-Revenue-Quarter/) | “Revenue was $1,154 million for Q4” |
| specs | T1 | [Pinterest ad specifications](https://help.pinterest.com/en-gb/business/article/pinterest-product-specs) | “2:3” |
| evolut | T1 | [Evolut Dorko case](https://evolutagency.com/pinterest-case-study/) | “a 35% increase in average order value” |
| stra | T1 | [Pinterest guide](https://business.pinterest.com/en-gb/pdf/pinterest-presents/path-to-performance/#page=3) | “82% boost in purchases” |
| api | T1 | [Pinterest API documentation](https://help.pinterest.com/en/business/article/the-pinterest-api-for-conversions) | “The Pinterest Conversions API” |
