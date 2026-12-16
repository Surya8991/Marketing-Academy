import { Figure } from "./Figure";
import s from "./DataDiagrams.module.css";

const tests = [
  { label: "CTA copy", effort: 0.2, impact: 0.8 },
  { label: "Headline test", effort: 0.3, impact: 0.9 },
  { label: "Form shortening", effort: 0.4, impact: 0.85 },
  { label: "Page redesign", effort: 0.85, impact: 0.9 },
  { label: "Color change", effort: 0.15, impact: 0.3 },
  { label: "Checkout flow", effort: 0.75, impact: 0.8 },
];

const quadrants = ["Do first", "Plan carefully", "Skip or deprioritize", "Quick wins"];

export function PriorityDiagram() {
  return (
    <Figure title="Test priority matrix">
      <div className={s.matrix}>
        <div className={s.chart} aria-hidden="true">
          <div className={s.yAxis}><span>Low impact</span><span>High impact</span></div>
          <div className={s.plot}>
            <svg width="100%" height="100%" fill="none">
              {["mint", "blue", "muted", "amber"].map((tint, i) => (
                <rect key={tint} x={i % 2 ? "50%" : 0} y={i > 1 ? "50%" : 0}
                  width="50%" height="50%" fill={`var(--${tint})`} />
              ))}
              <g stroke="var(--muted-foreground)" strokeDasharray="4 4">
                <line x1="50%" x2="50%" y2="100%" />
                <line y1="50%" y2="50%" x2="100%" />
              </g>
            </svg>
            <div className={s.quadrants}>
              {quadrants.map(name => <strong key={name}>{name}</strong>)}
            </div>
            {tests.map(({ label, effort, impact }, i) => (
              <span className={s.point} key={label}
                style={{ left: `${effort * 100}%`, bottom: `${impact * 100}%` }}>{i + 1}</span>
            ))}
          </div>
          <div className={s.xAxis}><span>Low effort</span><span>High effort</span></div>
        </div>
        <ol className={s.key} role="list">
          {tests.map(({ label, effort, impact }, i) => (
            <li key={label}>
              <span className={s.point}>{i + 1}</span>
              <span>{label}<span className="sr-only">, {effort} effort, {impact} impact. {quadrants[(impact < 0.5 ? 2 : 0) + (effort > 0.5 ? 1 : 0)]}.</span></span>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  );
}

const tasks = [
  { phase: "Prep", name: "Data audit and cleanup", days: 21 },
  { phase: "Prep", name: "Field mapping", days: 10 },
  { phase: "Test", name: "Sandbox test load", days: 7 },
  { phase: "Run", name: "Parallel run", days: 21 },
  { phase: "Launch", name: "Cutover and decommission", days: 7 },
];
const total = tasks.reduce((sum, task) => sum + task.days, 0);
const dates = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function date(day: number) {
  return dates.format(Date.UTC(2026, 0, day));
}

export function MigrationDiagram() {
  return (
    <Figure title="Tool migration timeline">
      <p className={s.dates}>{date(1)} – {date(total)}, 2026 · {total} days</p>
      <ol className={s.tasks} role="list">
        {tasks.map(({ phase, name, days }, i) => {
          const start = tasks.slice(0, i).reduce((sum, task) => sum + task.days, 0);
          return (
            <li key={name}>
              <div>
                <strong>{name}</strong>
                <p>{phase} · {date(start + 1)} – {date(start + days)}</p>
              </div>
              <svg aria-hidden="true" width="100%" height="16">
                <rect width="100%" height="16" rx="4" fill="var(--muted)" />
                <rect x={`${start / total * 100}%`} width={`${days / total * 100}%`}
                  height="16" rx="4" fill="currentColor" />
              </svg>
              <span>{days} days</span>
            </li>
          );
        })}
      </ol>
      <p className={s.note}>Each task starts the day after the previous one ends. This example leaves no buffer between tasks.</p>
    </Figure>
  );
}
