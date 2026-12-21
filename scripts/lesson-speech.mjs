// Convert author-written lesson MDX to a spoken script. Never evaluate MDX.
import { createProcessor } from "@mdx-js/mdx";
import gfm from "remark-gfm";
import { createRequire } from "node:module";
const { layoutFlow } = createRequire(import.meta.url)("../src/lib/vertical-flow.ts");
const parser = createProcessor({ remarkPlugins: [gfm] });

const terms = {
  "B2B": "business to business", "B2C": "business to consumer", "D2C": "direct to consumer",
  "B2B2C": "business to business to consumer", "A/B": "A B", "SaaS": "sass",
  "4Ps": "four P's", "7Ps": "seven P's", "4 Ps": "four P's", "7 Ps": "seven P's",
  "GA4": "G A four", "GSC": "G S C", "ROAS": "return on ad spend", "JSON-LD": "Jason L D",
  "TOFU": "top of the funnel", "MOFU": "middle of the funnel", "BOFU": "bottom of the funnel",
  "FAQ": "frequently asked questions", "FAQs": "frequently asked questions",
  "ChatGPT": "Chat G P T", "OpenAI": "Open A I", "1:1": "one to one",
  "1:Few": "one to few", "1:Many": "one to many", "iOS": "i O S",
  "e.g.": "for example", "i.e.": "that is",
  "Ahrefs": "H refs", "SEMrush": "Semrush", "hreflang": "H ref lang", "Hreflang": "H ref lang",
  "E-E-A-T": "E E A T", "robots.txt": "robots dot text", "llms.txt": "L L M's dot text",
  "sitemap.xml": "sitemap dot X M L", "Schema.org": "schema dot org", "schema.org": "schema dot org",
  "3xx": "three X X", "4xx": "four X X", "5xx": "five X X",
  "H1": "H one", "H2": "H two", "H3": "H three", "AP2": "A P two",
};
for (const word of ("SEO SEM GEO AEO AIO SGE SERP CTR CPC CPM CPA CAC CLV LTV MRR ARR NPS KPI ROI " +
  "CRO CTA CRM PR PRD ABM DTC API SDK UTM URL HTML CSS UX UI GTM PPC LCP INP CLS STP " +
  "CPL SQL MQL BDR SDR PLG PQL ICP MVP GDPR CCPA CMO CEO CFO CTO LLM GPT NLP " +
  "LLMO EEAT YMYL HSTS FID IP GTIN CSP DNS PAA MPN CWV SSL TLS DR GBP SSR SSG " +
  "AI SMS US UK EU USP PMF CVR AOV DAU MAU HTTPS HTTP XML CDN RSS CSV IPO CXL CMS").split(" ")) {
  terms[word] ??= [...word].join(" ");
}
const termPattern = new RegExp("(?<![a-zA-Z0-9])(" +
  Object.keys(terms).sort((a,b) => b.length-a.length).map(k => k.replaceAll(".", "\\.")).join("|") +
  ")(s)?(?![a-zA-Z0-9])", "g");
const units = { "$": "dollars", "£": "pounds", "₹": "rupees", "€": "euros" };
const multiples = { k: "thousand", m: "million", b: "billion" };

export function speak(input) {
  // Handle arithmetic before ordinary prose separators and date ranges.
  input = input.replace(/\b(20\d\d)-(\d\d)-(\d\d)\b/g, (_,y,m,d) =>
    new Date(Date.UTC(+y,+m-1,+d)).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}));
  if (/\s=\s|formula:|\s[×÷−]\s/i.test(input)) {
    input = input.replace(/\s+\/\s+/g, " divided by ").replace(/\s+[−–-]\s+/g, " minus ")
      .replace(/\s+x\s+/g, " times ").replace(/Gross Margin %/gi, "gross margin percentage")
      .replace("(Revenue in test group, Revenue in control group)", "(Revenue in test group minus revenue in control group)")
      .replace(/(\d+(?:\.\d+)?):1\b/g, "$1 to one");
  }
  return input.replace(/(?:https?:\/\/|www\.)[^\s]+/gi, "the linked page")
    .replace(/\b(301|302|404)(?=s?\b)(?!\s+(?:dollars|rupees|people|percent|milliseconds|pages|users|visitors))/g,
      code => ({ "301": "three oh one", "302": "three oh two", "404": "four oh four" })[code])
    .replace(/ROAS \(Return on Ad Spend\)|Return on Ad Spend \(ROAS\)/gi, "Return on ad spend")
    .replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
    .replace(/[\u2018\u2019]/g, "'").replace(/[“”"]/g, "")
    .replace(/(\d)\s*[–—-]\s*(?=[$₹€£]?\d)/g, "$1 to ")
    .replace(/(\d),(?=\d{2,3}\b)/g, "$1")
    .replace(/\bRs\.?\s*(?=\d)/g, "₹")
    .replace(/([$₹€£])(\d+(?:\.\d+)?)(?:([kmb])|\s+(thousand|million|billion|trillion|lakh|crore))?\b/gi, (_,c,n,m,scale) =>
      [n, m ? multiples[m.toLowerCase()] : scale, n === "1" && !m && !scale ? units[c].slice(0,-1) : units[c]].filter(Boolean).join(" "))
    .replace(/(dollars|pounds|rupees|euros)\/([a-z]+)/g, "$1 per $2")
    .replace(/\b(four|seven) Ps\b/gi, "$1 P's")
    .replace(/\b(\d+(?:\.\d+)?)x\b/gi, "$1 times").replace(/(\d)\s*ms\b/g, "$1 milliseconds")
    .replace(/\b20([1-3]\d)\b(?! (?:dollars|rupees|pounds|euros))/g, "twenty $1").replace(/(\d+)%/g, "$1 percent")
    // Kokoro reads a spaced A as the article “a” in terms like AI and E-E-A-T.
    .replace(termPattern, (_,word,s) => terms[word].replace(/\bA\b/g, "eigh") + (s ?? ""))
    .replace(/\bvs\.?(?=\s)/gi, "versus").replace(/&/g, " and ").replace(/(\d)\+(?!\w)/g, "$1 or more")
    .replace(/→|->|⇒/g, ", then ").replace(/×/g," times ").replace(/÷/g," divided by ")
    .replace(/≥|>=/g," at least ").replace(/≤|<=/g," at most ").replace(/=/g, " equals ")
    .replace(/>/g, " greater than ").replace(/</g," less than ").replace(/\+/g, " plus ")
    .replace(/%/g, " percent ").replace(/\s+\/\s+/g, " or ").replace(/[_]{3,}/g," blank ")
    .replace(/[|—–•·]/g, ", ").replace(/[{}[\]*#]/g, " ").replace(/\s+/g, " ")
    .replace(/\s+([.,!?:;])/g,"$1").replace(/^[,;:\s]+|[,;:\s]+$/g,"")
    .replace(/Example: the code shown here not the code shown here\./g,"Compare the two examples in the lesson.").trim();
}

// Diagram props are arrays, objects and scalars. Reject executable expressions.
function literal(node) {
  if (node.type === "Literal") return node.value;
  if (node.type === "ArrayExpression") return node.elements.map(literal);
  if (node.type === "ObjectExpression") return Object.fromEntries(node.properties.map(p =>
    [p.key.name ?? p.key.value, literal(p.value)]));
  throw Error("Nonliteral diagram property " + node.type);
}

const diagrams = {
  SearchStages: "Googlebot finds and reads a page. Google stores it in the search index, then ranks the best matches first.",
  SearchResultsDiagram: "A search can end on the results page itself, or someone can click through to a website.",
  TechnicalSeoDiagram: "Check whether search engines can crawl and index the page. Then review performance, JavaScript, structured data and security.",
  SearchIntentDiagram: "Match the format to the search. Someone learning how to brew coffee needs a guide. Someone comparing options needs a comparison.",
  PreferenceDiagram: "A shopper picks decaf in a coffee quiz. The CRM adds them to the decaf segment. A personal recommendation leads to an order.",
  TrackingDiagram: "The browser sends one event to your server, which forwards it to Google Analytics, Meta and TikTok.",
  MigrationDiagram: "The example allows 21 days for cleanup, 10 for mapping, 7 for testing, 21 for a parallel run and 7 for the final switch.",
  PriorityDiagram: "In this example, testing the headline offers high impact for relatively little effort. A redesign needs more planning.",
  HabitLoopDiagram: "A notification pings. You open the app and scroll. A new post or like rewards that response.",
};
const label = x => Array.isArray(x) ? x.map(label).join(", ") : String(x);
function sequence(steps) {
  if (steps.length < 2) return steps.join("");
  if (steps.length === 2 && !steps[0].endsWith("?")) return steps.join(", then ");
  return steps.map(step => /[.!?]$/.test(step) ? step : step + ".").join(" ");
}
function diagram(name, p, say) {
  if (diagrams[name]) return say(diagrams[name]);
  say(p.title);
  if (name === "MindMap") {
    for (const [,group,items] of p.branches) say(group + " includes " + items.join(", "));
  } else if (name === "LessonSequence") {
    for (const [a,b,action] of p.events) {
      const who = p.participants[a] + (b && b !== a ? " to " + p.participants[b] : "");
      say(who + ": " + action);
    }
  } else if (name === "LessonFlow") {
    for (const b of p.blocks) {
      say(b.heading);
      if (b.steps) {
        say(sequence(b.steps.map(label)));
        if (b.loopTo) say("The loop returns to " + label(b.steps[b.loopTo-1]));
      }
      for (const route of b.routes ?? []) say(sequence(route.map(label)));
      for (const [group,items] of b.groups ?? []) say(group + ": " + items.join(", "));
      for (const [item,count] of b.counts ?? []) say(item + ": " + count);
      if (b.items) say(b.items.map(label).join(". "));
      say(b.result);
    }
  } else if (name === "VerticalFlow") {
    const flow = layoutFlow(p);
    const node = id => p.nodes[id].replace(/\n/g,", ");
    if (flow.order?.map(node).join("|") === "Understand Customer|Define the Problem|Shape the Offer: Product + Price|Choose the Channel: Place|Craft the Message: Promotion|Reach the Audience|Observe Behavior" && flow.loopTo === 1) {
      say("Start by understanding your customer. What problem do they need to solve? That shapes the product you offer and the price you set.");
      say("Choose where to reach them and how to explain the offer. Once your message reaches them, watch what they do. What you learn takes you back to the customer.");
      say(p.caption);
      return;
    }
    const path = edges => edges.map(([,id,condition]) => (condition ? condition + ": " : "") + node(id));
    if (flow.order) {
      say(sequence(flow.order.map(node)));
      if (flow.loopTo) say("The loop returns to " + node(flow.order[flow.loopTo-1]));
    } else for (const section of flow.sections) {
      say(sequence([node(section.start), ...path(section.lead)]));
      for (const branch of section.branches) say(sequence(path(branch)));
    }
  } else throw Error("Unsupported diagram " + name);
  say(p.caption);
}

function isFormula(text) {
  return /^\w[^{}\n;<>]*\s=\s[^{}\n;<>]+$/.test(text) && / [×÷x+/−-] /.test(text);
}
// Speak the purpose of code snippets that carry the explanation in SEO lessons.
const spokenExamples = new Map([
  ["@context", "context field"], ["@type", "type field"], ["@id", "I D field"],
  ['fetchpriority="high"', "a high fetch priority"], ["font-display: optional", "the optional font display setting"],
  ['alt=""', "an empty alt attribute"], ['name: "Blue Suede Loafers"', "the name Blue Suede Loafers"],
  ["Disallow: /", "disallow followed by a single slash"],
  ["yourdomain.com/robots.txt", "the root of your domain, slash robots.txt"],
  ["yoursite.com/llms.txt", "the root of your site, slash llms.txt"],
  ["medium: ai-assistant", "the medium set to AI assistant"],
  ["example.com/fr/", "a French folder"], ["example.com/de/", "a German folder"], ["example.com/es/", "a Spanish folder"],
  ['site:yourwebsite.com "keyword"', "using the site operator, your domain, and the keyword in quotes"],
  ["https://yourbrand.com/#organization", "your domain followed by a hash sign and the word organization"],
  ["Strict-Transport-Security: max-age=31536000; includeSubDomains", "a one year policy that includes subdomains"],
  ["/blog/p=1284?cat=seo&ref=post", "a post number followed by a string of parameters"],
]);
function inline(n) {
  if (n.type === "text") return n.value;
  if (n.type === "inlineCode") {
    if (spokenExamples.has(n.value)) return spokenExamples.get(n.value);
    if (n.value.startsWith('"mainEntityOfPage":')) return "the main entity of page property and the same I D";
    if (/^"[\w ,.-]+"$/.test(n.value)) return n.value.slice(1, -1);
    if (isFormula(n.value)) return n.value;
    if (/^p=(none|reject|quarantine)$/.test(n.value)) return n.value.replace("=", " equals ");
    if (/^\/[\w/-]*$/.test(n.value)) return n.value.replaceAll("/", " slash ");
    if (/^<\/?[\w-]+>$/.test(n.value)) return "the " + n.value.replace(/[<>/]/g,"") + " tag";
    return /^[\w .-]{1,45}$/.test(n.value) ? n.value : "the code shown here";
  }
  if (n.type === "break") return " ";
  if (n.type === "image") return n.alt ?? "";
  return (n.children ?? []).map(inline).join("");
}

export function scriptFor(source, title) {
  const script = [];
  function say(raw, kind = "body", chapter) {
    if (!raw) return;
    const text = speak(raw);
    if (!/[\p{L}\p{N}]/u.test(text) || /^the code shown here\.?$/i.test(text)) return;
    // Short breaths between thought groups. Split long paragraphs at sentences.
    const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
      .flatMap(s => s.length > 320 ? s.split(/(?<=[,;])\s+/) : [s]);
    let part = "";
    function emit() {
      script.push({ text: /[.!?]$/.test(part) ? part : part + ".", kind, ...(chapter ? { chapter } : {}) });
      chapter = undefined;
    }
    for (const sentence of sentences) {
      if (part && part.length + sentence.length > 275) {
        part = part.replace(/[,;]$/, "");
        emit();
        part = "";
      }
      part = (part + " " + sentence).trim();
    }
    if (part) emit();
  }
  function visit(n) {
    if (n.type === "code" && !n.lang && isFormula(n.value)) return say(n.value);
    if (n.type === "heading") {
      const heading = inline(n).trim();
      if (n.depth > 1) say(heading, "heading", n.depth === 2 ? heading : undefined);
      return;
    }
    if (n.type === "paragraph") return say(inline(n));
    if (n.type === "table") {
      const [columns,...rows] = n.children.map(row => row.children.map(inline));
      for (const row of rows) {
        const details = row.slice(1).map((cell,i) => cell ? columns[i+1] + ": " + cell : "").filter(Boolean);
        say([row[0],...details].join(". "), "row");
      }
      return;
    }
    if (n.type === "mdxJsxFlowElement") {
      if (["Quiz","PracticeCheck","ResourceList"].includes(n.name)) return;
      if (/Lab$|Tester$|Calculator$/.test(n.name)) return say("You can pause here to try the interactive example in the lesson.");
      const p = Object.fromEntries(n.attributes.map(a => [a.name, a.value?.type ?
        literal(a.value.data.estree.body[0].expression) : a.value]));
      if (n.name === "InAction") {
        const example = p.companyName && !p.where?.startsWith(p.companyName)
          ? "Here's an example from " + p.companyName + ". " : "Consider this example. ";
        say(example + (p.where ?? p.concept));
        say(p.why);
        say(p.what);
        say(p.benefit);
        say(p.timeframe);
        say(p.counterExample);
        return;
      }
      if (n.name === "Callout") say(p.title);
      else if (!["span","ExampleLink"].includes(n.name)) return diagram(n.name,p,say);
    }
    for (const child of n.children ?? []) visit(child);
  }
  const document = parser.parse(source);
  const h1 = document.children.find(c => c.type === "heading" && c.depth === 1);
  say(h1 ? inline(h1) : title, "title", "Introduction");
  visit(document);
  return script;
}
