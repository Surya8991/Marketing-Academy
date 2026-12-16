import { ArrowUpRight, BookOpen, CircleHelp, Columns2, FileText, House, Link2, Monitor, Search, ShoppingBag, Sparkles, SquareUserRound } from "lucide-react";
import { Arrow, Figure } from "./Figure";
import { icons } from "./diagram-icons";
import s from "./SearchDiagrams.module.css";

const paths = [
  {
    title: "An answer on Google",
    results: [[Sparkles, "AI Overview"], [FileText, "Featured snippet"], [SquareUserRound, "Knowledge panel"]],
    icon: Monitor,
    outcome: "The searcher may leave without clicking.",
  },
  {
    title: "A path to your site",
    results: [[Link2, "Top 10 blue links"], [CircleHelp, "People also ask"]],
    icon: ArrowUpRight,
    outcome: "The searcher may click through to your page.",
  },
] as const;

export function SearchResultsDiagram() {
  return (
    <Figure title="Two ways a search can end" caption="Modern search results include multiple answer formats before the traditional blue links.">
      <div className={s.query}><Search size={20} />What is a canonical URL?</div>
      <svg className={s.fork} viewBox="6 0 288 44" aria-hidden="true" preserveAspectRatio="none"
        fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M150 0V18M6 39V28Q6 18 16 18H284Q294 18 294 28V39" vectorEffect="non-scaling-stroke" />
        <path d="M1 33l5 6 5-6m278 0 5 6 5-6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={s.paths}>
        {paths.map(({ title, results, icon: Outcome, outcome }) => (
          <div key={title} className={s.path}>
            <strong>{title}</strong>
            <ul role="list">
              {results.map(([Icon, label]) => (
                <li key={label}><Icon size={20} />{label}</li>
              ))}
            </ul>
            <p><Outcome size={22} />{outcome}</p>
          </div>
        ))}
      </div>
    </Figure>
  );
}

const intents = [
  [BookOpen, "Information", "how to brew coffee", "Write a guide"],
  [Columns2, "Comparison", "pour-over vs French press", "Write a comparison post"],
  [ShoppingBag, "Purchase", "buy a French press", "Build a landing page"],
  [House, "Navigation", "Blue Bottle Coffee", "Optimize your homepage"],
] as const;

export function SearchIntentDiagram() {
  return (
    <Figure title="What does the searcher want?" caption="Match your content format to what the search intent tells you the person wants">
      <ul className={s.intents} role="list">
        {intents.map(([Icon, intent, query, format]) => (
          <li key={intent}>
            <span className={s.icon}><Icon size={24} strokeWidth={1.75} /></span>
            <div><strong>{intent}</strong><p>“{query}”</p></div>
            <Arrow />
            <span>{format}</span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

type Branch = [icon: keyof typeof icons, name: string, items: string[]];

export function TechnicalSeoDiagram() {
  return <MindMap title="Technical SEO" branches={[
    ["Globe", "Crawlability", ["Internal links", "Server errors", "Crawl budget"]],
    ["BookOpen", "Indexability", ["noindex tags", "robots.txt", "Canonical tags"]],
    ["Gauge", "Performance", ["Core Web Vitals", "LCP under 2.5 s", "INP under 200 ms"]],
    ["CodeXml", "JavaScript", ["Server-side rendering", "Static generation", "JavaScript audits"]],
    ["Braces", "Structured data", ["Schema markup", "Rich results", "JSON-LD format"]],
    ["ShieldCheck", "Security", ["HTTPS", "Secure headers"]],
  ]} />;
}

export function MindMap({ title, branches, caption }: { title: string; branches: Branch[]; caption?: string }) {
  return (
    <Figure title={title} caption={caption}>
      <ul className={s.tree} role="list" data-mind-map="">
        {branches.map(([symbol, name, items]) => {
          const Icon = icons[symbol];
          return <li key={name}>
            <div><span className={s.icon}><Icon size={22} aria-hidden="true" /></span><strong>{name}</strong></div>
            <ul role="list">{items.map((item, i) => (
              <li key={item}>
                <svg aria-hidden="true" width="22" height="26" stroke="currentColor" fill="none">
                  <path d="M1 0v5q0 8 8 8h10" />
                  {i < items.length - 1 && <path d="M1 0v26" />}
                  <circle cx="19" cy="13" r="2.5" fill="currentColor" stroke="none" />
                </svg>
                {item}
              </li>
            ))}</ul>
          </li>;
        })}
      </ul>
    </Figure>
  );
}
