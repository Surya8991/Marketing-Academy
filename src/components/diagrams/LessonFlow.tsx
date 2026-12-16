import { ArrowDown, ArrowDownRight, Repeat2 } from "lucide-react";
import { icons } from "./diagram-icons";
import { Arrow, Figure } from "./Figure";
import s from "./LessonFlow.module.css";

// A pair is a short label and its explanation. Each row is an independent path.
type Label = string | [string, string];
type Route = [Label, Label] | [Label, Label, Label];
type Sequence = { steps: Label[]; symbols?: (keyof typeof icons)[]; loopTo?: number };
type Block = {
  heading?: string;
  result?: string;
} & (
  | Sequence
  | { routes: Route[] }
  | { groups: [string, string[]][] }
  | { items: Label[] }
  | { counts: [string, number][] }
);

type Props = {
  icon: keyof typeof icons;
  title: string;
  blocks: Block[];
  caption?: string;
};

function Text({ value }: { value: Label }) {
  if (typeof value === "string") return <span>{value}</span>;
  return <span><strong>{value[0]}</strong><span className={s.detail}>{value[1]}</span></span>;
}

export function Steps({ steps, symbols, loopTo }: Sequence) {
  const target = loopTo && steps[loopTo - 1];
  const compact = steps.length <= 4 && steps.every(step =>
    (typeof step === "string" ? step : step.join(" ")).length <= 56
  );
  return (
    <>
      <ol className={s.steps} data-inline={compact} data-cycle={!!target} role="list">
        {steps.map((step, i) => {
          const symbol = symbols?.[i];
          const Icon = symbol && icons[symbol];
          return (
            <li key={i} data-return={loopTo && i + 1 >= loopTo ? (i + 1 === loopTo ? "end" : "rail") : undefined}>
              <span className={s.marker} aria-hidden="true">{Icon ? <Icon strokeWidth={1.8} /> : i + 1}</span>
              <Text value={step} />
              {i < steps.length - 1 && <Arrow className={s.next} />}
            </li>
          );
        })}
      </ol>
      {target && (
        <p className={s.loop}>
          <Repeat2 size={21} aria-hidden="true" />
          <span>Return to {symbols ? "" : `step ${loopTo} · `}{typeof target === "string" ? target : target[0]}</span>
        </p>
      )}
    </>
  );
}

function Content({ block }: { block: Block }) {
  if ("steps" in block) return <Steps {...block} />;

  if ("routes" in block) {
    return (
      <ul className={s.routes} role="list">
        {block.routes.map((route, i) => (
          <li key={i} data-columns={route.length}>
            {route.map((label, j) => (
              <div key={j}>
                {j > 0 && <Arrow className={s.across} />}
                <Text value={label} />
              </div>
            ))}
          </li>
        ))}
      </ul>
    );
  }

  if ("groups" in block) {
    return (
      <div className={s.groups}>
        {block.groups.map(([name, items]) => (
          <div key={name}>
            <strong>{name}</strong>
            <ul role="list">{items.map(item => (
              <li key={item}><ArrowDownRight size={17} aria-hidden="true" />{item}</li>
            ))}</ul>
          </div>
        ))}
      </div>
    );
  }

  if ("items" in block) {
    return (
      <ul className={s.items} role="list">
        {block.items.map((item, i) => (
          <li key={i}>
            <svg width="24" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 1v4q0 6 6 6h11" /><circle cx="19" cy="11" r="3" fill="var(--card)" />
            </svg>
            <Text value={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ol className={s.counts} role="list">
      {block.counts.map(([label, count], i) => {
        const previous = block.counts[Math.max(0, i - 1)][1];
        const rate = previous ? count / previous : 0;
        return (
          <li key={label}>
            <span>{label}</span>
            <strong>{count.toLocaleString("en-US")}</strong>
            <svg width="100%" height="14" aria-hidden="true">
              <rect width="100%" height="14" rx="4" fill="var(--muted)" />
              <rect width={`${rate * 100}%`} height="14" rx="3" fill="currentColor" />
            </svg>
            <span>{rate.toLocaleString("en-US", { style: "percent", maximumFractionDigits: 1 })}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function LessonFlow({ icon, title, blocks, caption }: Props) {
  const Icon = icons[icon];
  return (
    <Figure title={title} caption={caption} icon={<Icon aria-hidden="true" size={26} strokeWidth={1.8} />}>
      <div className={s.flow}>
        {blocks.map((block, i) => (
          <div className={s.block} key={i}>
            {block.heading && <p className={s.heading}>{block.heading}</p>}
            <Content block={block} />
            {block.result && <p className={s.result}><ArrowDown size={19} aria-hidden="true" />{block.result}</p>}
          </div>
        ))}
      </div>
    </Figure>
  );
}
