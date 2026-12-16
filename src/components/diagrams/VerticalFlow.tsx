import { ArrowDown, Merge, Repeat2, Split } from "lucide-react";
import { layoutFlow, type Graph, type Edge } from "@/lib/vertical-flow";
import { Figure } from "./Figure";
import { icons } from "./diagram-icons";
import { Steps } from "./LessonFlow";
import s from "./VerticalFlow.module.css";

type Props = Graph & { title: string; icon: keyof typeof icons; caption?: string };

function parts(text: string): string | [string, string] {
  const [title, ...detail] = text.split("\n");
  return detail.length ? [title, detail.join(" ")] : title;
}

function Label({ text }: { text: string }) {
  const value = parts(text);
  if (typeof value === "string") return <span>{value}</span>;
  return <span><strong>{value[0]}</strong><span className={s.detail}>{value[1]}</span></span>;
}

function Connector({ dotted }: { dotted: boolean }) {
  return (
    <svg className={s.arrow} viewBox="0 0 32 16" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8h27" strokeDasharray={dotted ? "2 4" : undefined} />
      <path d="m23 2 6 6-6 6" />
    </svg>
  );
}

function Paths({ graph }: { graph: Graph }) {
  const { nodes, decisions } = graph;
  const layout = layoutFlow(graph);
  if (layout.order) {
    return <Steps steps={layout.order.map(id => parts(nodes[id]))} loopTo={layout.loopTo} />;
  }

  const { sections } = layout;
  const numbers = new Map(sections.map(({ start }, i) => [start, i + 1]));
  const inputs = sections.slice(0, -1);
  const last = sections[sections.length - 1];
  const converge = inputs.length > 1 && inputs.every(({ lead, branches }) =>
    !lead.length && branches.length === 1 && branches[0].length === 1 &&
    branches[0][0][1] === last.start && !branches[0][0][3]
  );

  function destination(id: string, current: number) {
    const number = numbers.get(id);
    if (!number) return <Label text={nodes[id]} />;
    const back = number <= current;
    const target = nodes[id].split("\n")[0];
    return (
      <span className={s.reference}>
        {back && <Repeat2 aria-hidden="true" size={18} />}
        <span>
          {back ? "Return to " : "Continue to "}
          {sections.length === 1 ? target : `section ${number}`}
          {sections.length > 1 && number !== current + 1 && ` · ${target}`}
        </span>
      </span>
    );
  }

  function step([, id, label, style]: Edge, current: number) {
    return (
      <div className={s.step}>
        {style ? <Connector dotted /> : <ArrowDown size={18} aria-hidden="true" />}
        <div>
          {label && <strong className={s.condition}>{label}</strong>}
          {destination(id, current)}
        </div>
      </div>
    );
  }

  return <>
    {converge && (
      <ul role="list" className={s.inputs}>
        {inputs.map(({ start, branches }) => (
          <li key={start}>
            <Label text={nodes[start]} />
            {branches[0][0][2] && <span><Connector dotted={false} />{branches[0][0][2]}</span>}
          </li>
        ))}
      </ul>
    )}
    {sections.map(({ start, lead, branches }, i) => {
      if (converge && start !== last.start) return null;
      if (!lead.length && !branches.length) {
        return <div key={start} className={s.separate}><Label text={nodes[start]} /></div>;
      }
      const prompt = lead.at(-1)?.[1] ?? start;
      const split = decisions?.includes(prompt);
      const end = branches[0]?.at(-1)?.[1];
      const common = end && branches.length > 1 && branches.every(path =>
        path.length > 1 && path.at(-1)?.[1] === end && !path.at(-1)?.[2] && !path.at(-1)?.[3]
      );
      return (
        <div className={s.section} key={start}>
          <div className={s.head}>
            {converge ? <Merge size={19} aria-hidden="true" /> :
              sections.length > 1 ? <span>{i + 1}</span> : <Split size={19} aria-hidden="true" />}
            <Label text={nodes[start]} />
          </div>
          {lead.map((edge, j) => (
            <div key={j} className={split && edge[1] === prompt ? s.question : undefined}>
              {step(edge, i + 1)}
            </div>
          ))}
          {branches.length > 0 && (
            <ul className={s.tree} role="list">
              {branches.map(([first, ...rest], j) => (
                <li key={j}>
                  <svg className={s.elbow} width="24" height="24" fill="none" aria-hidden="true">
                    <path d="M1 0v4q0 8 8 8h13m-5-5 5 5-5 5" stroke="currentColor"
                      strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"
                      strokeDasharray={!first[2] && first[3] ? "3 3" : undefined} />
                  </svg>
                  <div className={s.route}>
                    {first[2] && (
                      <div className={s.label}>
                        <strong>{first[2]}</strong>
                        <Connector dotted={!!first[3]} />
                      </div>
                    )}
                    <div>
                      {destination(first[1], i + 1)}
                      {(common ? rest.slice(0, -1) : rest).map((edge, k) => <div key={k}>{step(edge, i + 1)}</div>)}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {common && <div className={s.merge}>
            <svg width="28" height="24" aria-hidden="true" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 2q0 8 12 8T26 2M14 2v20m-5-5 5 5 5-5" />
            </svg>
            {destination(end, i + 1)}
          </div>}
        </div>
      );
    })}
  </>;
}

export function VerticalFlow({ title, icon, caption, ...graph }: Props) {
  const Icon = icons[icon];
  return (
    <Figure title={title} caption={caption} icon={<Icon size={26} strokeWidth={1.8} aria-hidden="true" />}>
      <div data-vertical-flow="" className={s.paths}>
        <Paths graph={graph} />
      </div>
    </Figure>
  );
}
