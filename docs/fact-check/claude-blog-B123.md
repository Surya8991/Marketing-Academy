# Claude Blog fact-check · Batch 123

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines refer to the pre-edit text. Scores measure support in the fetched source.

28 claim groups. Verified (V) 7 · Paraphrase (P) 15 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 1 · Unverified (U) 5.

## email/amp-for-email

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 11,21,23 | Client support and delivery caveats | P | 0.8 | clients | Kept supported clients as examples and noted recipient configuration. |
| 33,35,42,93 | MIME fallback, part order and old messages | P | 0.8 | mime | Used working specification URL. 30 days is an example. |
| 46 | Gmail test sender | P | 0.8 | test | Kept testing distinct from registration. |
| 48,50,52,53,55 | Registration timestamp, per-sender review and response time | P | 0.8 | reg | Kept target response as an aim and described registration separately. |
| 51,119 | Gmail authentication and endpoint requirements | P | 0.8 | sec | Specified organizational domain alignment and pointed to remaining requirements. |
| 130 | Hypothetical lift calculation | U | N/A | - | 75/1,000 minus 60/1,000 is 1.5 percentage points or 15 extra responses. |

## email/behavioral-triggers

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 11,13,15,19,24,41,50,74,92 | Triggers, filters and exit logic | P | 0.8 | klav | Added recheck before each send and purchase exit. |
| 29 | 2% of sends and 37% of sales | V | 1.0 | omni | Scoped to Omnisend merchants and attributed sales. No incremental lift inference. |
| 68,70,72,80,81,82,83,84 | Universal send delays and reference wording | U | N/A | - | Replaced fixed timing recommendations with test intervals and qualification checks. |

## email/compliance

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,58,60,96,97,98,99,100,101 | US commercial email checks | P | 0.8 | ftc | Scoped address requirement to commercial mail and preserved ten business days. |
| 15,61,62,64,65,105,106,107,109 | CASL consent, identification and opt-outs | P | 0.8 | crtc | Distinguished applicable exceptions and affirmative choice. |
| 108 | CASL two years and six months | V | 1.0 | crtcguide | Kept separate windows for qualifying transactions and inquiries. |
| 27,29 | Irish existing-customer exception | P | 0.8 | ire | Specified initial marketing contact deadline and scope. |
| 33 | 300 minus 18 minus 22 | U | N/A | - | Hypothetical calculation verified as 260. |
| 41 | Gmail one-click and body link | P | 0.8 | gmail | Kept bulk marketing and subscribed message requirements. |
| 17,66,113,114,115,117 | EU lawful basis and withdrawal | P | 0.8 | gdpr | Distinguished local channel rules from GDPR and retained objections. |
| 116 | UK soft opt-in | P | 0.8 | ico | Kept local scope and similar offerings. |

## email/deliverability

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 25,43 | Example delivery and opens | U | N/A | - | Hypothetical. 9,900/10,000 is 99% accepted. Confirm folder and activity independently. |
| 30 | Bulk sender Gmail requirements | P | 0.8 | gmail | Kept published standards for personal Gmail accounts. |
| 39 | HMRC half a billion phishing messages | V | 1.0 | hmrc | Kept scope and baseline. |
| 52,58,65,73,93,103,197,209 | Authentication and obsolete pct setting | P | 0.8 | rfc | Used current DMARC reference and kept defensive deployment checks. |
| 78,81 | Rakuten 50% fewer calls | U | N/A | - | First-party slides unavailable. Removed case. |
| 144 | Gmail daily complaint thresholds | V | 1.0 | spam | Kept thresholds and provider scope. |
| 154,157,158 | Mailchimp historical opt-in outcomes | R | 0.0 | opt | Only secondary corroboration was established. Removed benchmark. |
| 172,181,188 | Warm-up and recovery | P | 0.8 | gmail | Used gradual sending and review rather than a fixed timetable. |
| 211,213 | SPF ten DNS-querying terms | V | 1.0 | spf | Kept nested evaluation context. |
| 223 | Legacy reputation dashboards in v2 | V | 1.0 | pm2 | Kept platform distinction. |
| 225 | Dashboard latency | V | 1.0 | pm | Kept typical 24 hours and caveats. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| clients | T1 | [amp.dev](https://amp.dev/support/faq/email-support) | “Mail.ru” |
| mime | T1 | [amp.dev](https://amp.dev/documentation/guides-and-tutorials/learn/email-spec/amp-email-structure) | “placing the text/x-amp-html MIME part before the text/html MIME part” |
| test | T1 | [developers.google.com](https://developers.google.com/workspace/gmail/ampemail/testing-dynamic-email) | “Testing dynamic email in Gmail” |
| reg | T1 | [developers.google.com](https://developers.google.com/workspace/gmail/ampemail/register) | “Google aims to respond to most requests within 5 business days.” |
| sec | T1 | [developers.google.com](https://developers.google.com/workspace/gmail/ampemail/security-requirements) | “The DKIM-authenticated signing domain must be aligned with the domain of the email in the From field.” |
| klav | T1 | [help.klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/115002779051) | “How flow triggers and filters work” |
| omni | T2 | [www.omnisend.com](https://www.omnisend.com/2025-ecommerce-marketing-report/) | “2% of total email volume accounted for an incredible 37% of all email-driven sales.” |
| ftc | T1 | [www.ftc.gov](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) | “You must honor a recipient’s opt-out request within 10 business days.” |
| crtc | T1 | [crtc.gc.ca](https://crtc.gc.ca/eng/com500/faq500.htm) | “Frequently Asked Questions about Canada’s Anti-Spam Legislation” |
| crtcguide | T1 | [crtc.gc.ca](https://crtc.gc.ca/eng/com500/guide.htm) | “either 2 years or six months following the last transaction date” |
| ire | T1 | [dataprotection.ie](https://dataprotection.ie/en/faqs/direct-marketing/consent-explicitly-required-all-cases-electronic-direct-marketing) | “The initial direct marketing communication must be sent within 12 months of the date of the original sale to the customer.” |
| gmail | T1 | [support.google.com](https://support.google.com/a/answer/81126) | “Marketing messages and subscribed messages must support one-click unsubscribe, and include a clearly visible unsubscribe link in the message body.” |
| gdpr | T1 | [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) | “Where personal data are processed for direct marketing purposes, the data subject shall have the right to object at any time” |
| ico | T1 | [cy.ico.org.uk](https://cy.ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-electronic-mail/how-do-we-comply-with-the-pecr-electronic-mail-marketing-rules/) | “if the message is about your similar products and services” |
| hmrc | T1 | [www.gov.uk](https://www.gov.uk/government/news/record-number-of-fake-hmrc-websites-deactivated) | “since 2016 blocked half a billion phishing emails through DMARC” |
| rfc | T1 | [www.rfc-editor.org](https://www.rfc-editor.org/rfc/rfc9989.html#appendix-A.6) | “Operational experience showed that the “pct” tag was usually not accurately applied” |
| spam | T1 | [support.google.com](https://support.google.com/a/answer/14229414) | “keep their spam rate below 0.1% and should prevent spam rates from ever reaching 0.3% or higher” |
| opt | T4 | [www.toptal.com](https://www.toptal.com/external-blogs/growth-collective/double-opt-in) | “a 72.2% increase in unique opens and a 75.6% increase in total opens” |
| spf | T1 | [www.rfc-editor.org](https://www.rfc-editor.org/rfc/rfc7208.html#section-4.6.4) | “implementations MUST limit the total number of those terms to 10” |
| pm2 | T1 | [support.google.com](https://support.google.com/mail/answer/16594218?hl=en) | “with the exception of the Domain and IP Reputation dashboards, which will be retired” |
| pm | T1 | [support.google.com](https://support.google.com/a/answer/14668346) | “Typically, the data is updated within 24 hours but can take longer.” |
