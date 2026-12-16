import { CornerDownLeft, MessageSquareText } from "lucide-react";
import { Arrow, Figure } from "./Figure";
import { icons } from "./diagram-icons";
import s from "./LessonSequence.module.css";

type Event = [from: string, to: string, action: string, kind?: "reply"]
  | [participant: string, to: null, note: string];

type Props = {
  title: string;
  icon: keyof typeof icons;
  participants: Record<string, string>;
  events: Event[];
  caption?: string;
};

export function LessonSequence({ title, icon, participants, events, caption }: Props) {
  const Icon = icons[icon];
  return (
    <Figure title={title} caption={caption} icon={<Icon aria-hidden="true" size={26} strokeWidth={1.8} />}>
      <ol className={s.sequence} data-sequence="" role="list">
        {events.map(([from, to, action, kind], i) => {
          const note = to === null;
          const self = to === from;
          const reply = kind === "reply";
          return (
            <li key={i} className={note ? s.note : undefined}>
              <span className={s.number} aria-hidden="true">{i + 1}</span>
              <div className={s.parties}>
                <span>{participants[from]}</span>
                {note ? <MessageSquareText size={18} aria-hidden="true" /> :
                  self ? <CornerDownLeft size={19} aria-hidden="true" /> :
                    <>
                      <span className="sr-only">{reply ? " replies to " : " to "}</span>
                      <Arrow className={reply ? s.reply : undefined} />
                      <span>{participants[to]}</span>
                    </>}
              </div>
              <span className={s.action}>{note && <span className="sr-only">Note. </span>}{action}</span>
            </li>
          );
        })}
      </ol>
    </Figure>
  );
}
