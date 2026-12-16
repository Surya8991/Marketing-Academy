import { BadgeCheck, ContactRound, ListChecks, Mail, UserRound } from "lucide-react";
import { Arrow, Figure, Illustration } from "./Figure";
import s from "./JourneyDiagrams.module.css";

const habits = [
  {
    name: "Cue",
    detail: "A notification pings.",
    art: (
      <Illustration tint="blue">
        <path d="M28 53c12-10-1-31 20-32s9 22 20 32Z" fill="var(--card)" />
        <path d="M48 16v5m-6 36a6 6 0 0 0 12 0" />
        <path d="M28 24q-6 5-6 13m46-13q6 5 6 13M23 18q-8 6-9 16m59-16q8 6 9 16" stroke="var(--accent)" />
      </Illustration>
    ),
  },
  {
    name: "Routine",
    detail: "You open the app and scroll.",
    art: (
      <Illustration tint="lav">
        <rect x="30" y="10" width="36" height="60" rx="6" fill="var(--card)" />
        <path d="M43 16h10M44 64h8M37 50h15m-15 6h21" />
        <rect x="37" y="24" width="22" height="19" rx="2" fill="var(--lav)" />
        <path d="M75 49V29l-5 5m5-5 5 5" stroke="var(--accent)" />
      </Illustration>
    ),
  },
  {
    name: "Reward",
    detail: "You find a new post or see a like.",
    art: (
      <Illustration tint="mint">
        <path d="M27 19h42a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H47L34 67V57h-7a6 6 0 0 1-6-6V25a6 6 0 0 1 6-6Z" fill="var(--card)" />
        <path d="M48 49C16 29 44 22 48 34 52 22 80 29 48 49Z" fill="var(--accent)" stroke="var(--accent)" />
      </Illustration>
    ),
  },
];

export function HabitLoopDiagram() {
  return (
    <Figure title="How a habit repeats">
      <div className={s.loop}>
        <ol role="list">
          {habits.map(({ name, detail, art }, i) => (
            <li key={name}>
              {art}
              <div><strong>{name}</strong><p>{detail}</p></div>
              {i < habits.length - 1 && <Arrow className={s.arrow} />}
            </li>
          ))}
        </ol>
        <div className={s.return}>
          <span>Craving</span>
          <span className="sr-only"> connects the reward to the next cue.</span>
        </div>
      </div>
    </Figure>
  );
}

const steps = [
  [UserRound, "Anonymous visitor", "A shopper takes a coffee quiz."],
  [ListChecks, "Preference collected", "The quiz sends their choice of decaf to your CRM."],
  [ContactRound, "Customer profile", "The CRM adds the shopper to the decaf segment."],
  [Mail, "Personalized email or SMS", "A message recommends a decaf blend."],
  [BadgeCheck, "High-intent conversion", "The shopper orders the blend."],
] as const;

export function PreferenceDiagram() {
  return (
    <Figure title="From a quiz answer to a conversion">
      <ol className={s.steps} role="list">
        {steps.map(([Icon, state, action], i) => (
          <li key={state}>
            <div className={s.marker}>
              <Icon size={24} strokeWidth={1.8} />
              {i < steps.length - 1 && <Arrow className={s.next} />}
            </div>
            <strong>{state}</strong>
            <p>{action}</p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function TrackingDiagram() {
  return (
    <Figure title="One event, three destinations">
      <div className={s.tracking}>
        <div className={s.endpoint}>
          <Illustration tint="blue">
            <rect x="16" y="17" width="64" height="47" rx="5" fill="var(--card)" />
            <path d="M16 29h64M24 23h1m6 0h1m6 0h1M49 52l7 7 5-5-7-7 8-3-23-9 7 23Z" />
            <path d="M32 41h-5m7-7-4-4m11 2v-1" stroke="var(--accent)" />
          </Illustration>
          <div><strong>Browser</strong><p>Sends one event to metrics.yourbrand.com</p></div>
        </div>
        <Arrow className={s.transfer} />
        <div className={s.endpoint}>
          <Illustration tint="lav">
            {[17, 43].map(y => (
              <g key={y} transform={`translate(19 ${y})`}>
                <rect width="58" height="20" rx="4" fill="var(--card)" />
                <path d="M9 10h16" />
                <circle cx="48" cy="10" r="2.5" fill="var(--accent)" stroke="none" />
              </g>
            ))}
          </Illustration>
          <div><strong>Your server (sGTM)</strong><p>Hashes the email, adds FBP/FBC cookies and an event ID.</p></div>
        </div>
        <div className={s.receivers}>
          <strong>Where the server sends the event</strong>
          <ul role="list">
            {["GA4 Measurement Protocol", "Meta Conversions API", "TikTok Events API"].map(name =>
              <li key={name}><Arrow />{name}</li>
            )}
          </ul>
        </div>
      </div>
      <p className={s.note}>A browser ad blocker can affect the first request. The three requests from your server happen outside the browser.</p>
    </Figure>
  );
}
