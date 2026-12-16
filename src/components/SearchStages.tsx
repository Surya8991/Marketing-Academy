import styles from "./SearchStages.module.css";

function Page() {
  return (
    <g fill="var(--card)">
      <path d="M27 14h26l10 10v37H27z" />
      <path d="M53 14v10h10" />
      <path d="M34 29h12" stroke="var(--accent)" strokeWidth="3" />
      <path d="M34 37h21M34 44h16M34 51h19" />
    </g>
  );
}

const stages = [
  {
    name: "Crawl",
    tint: "var(--blue)",
    art: (
      <>
        <Page />
        <path d="m69 57 12 12" strokeWidth="5" />
        <circle cx="60" cy="48" r="14" fill="var(--blue)" strokeWidth="3" />
        <path d="M53 47a7 7 0 0 1 6-6" />
      </>
    ),
    action: "Googlebot finds your URL and reads the page.",
    issue: "Blocked?",
    outcome: "Googlebot can’t read the content.",
  },
  {
    name: "Index",
    tint: "var(--lav)",
    art: (
      <>
        <path d="M17 62V24h19l6 6h31v32z" fill="var(--lav)" />
        <g transform="translate(3 -5)"><Page /></g>
        <path d="M17 64l7-26h56l-7 26z" fill="var(--lav)" />
        <rect x="37" y="46" width="23" height="9" rx="2" fill="var(--card)" />
      </>
    ),
    action: "Google stores the page in its search index.",
    issue: "Duplicate?",
    outcome: "Google may index another version.",
  },
  {
    name: "Rank",
    tint: "var(--mint)",
    art: (
      <>
        <rect x="16" y="14" width="64" height="52" rx="5" fill="var(--card)" />
        <path d="M16 29h64M36 22h22" />
        <circle cx="26" cy="21" r="3" />
        <path d="m28 23 3 3" />
        <rect x="23" y="35" width="50" height="13" rx="2" fill="var(--mint)" />
        <path d="M30 41.5h13" stroke="var(--accent)" strokeWidth="3" />
        <path d="M49 41.5h16M24 55h33M24 60h22" />
      </>
    ),
    action: "Google shows the best matches first.",
    issue: "Weak match?",
    outcome: "Other pages may rank higher.",
  },
];

export default function SearchStages() {
  return (
    <figure className={`not-prose ${styles.figure}`} aria-label="How a page reaches Google Search">
      <ol className={styles.flow} role="list">
        {stages.map(({ name, tint, art, action, issue, outcome }, index) => (
          <li key={name} className={styles.stage}>
            <svg className={styles.art} viewBox="0 0 96 80" aria-hidden="true"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <circle cx="48" cy="40" r="40" fill={tint} stroke="none" />
              {art}
            </svg>
            {index < stages.length - 1 && (
              <svg className={styles.arrow} viewBox="0 0 80 16" aria-hidden="true"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
                <path d="M2 8h74" strokeDasharray="3 6" />
                <path d="m71 2 6 6-6 6" />
              </svg>
            )}
            <strong className={styles.name}>{name}</strong>
            <p>{action}</p>
            <p className={styles.issue}>
              <strong>{issue}</strong> {outcome}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
