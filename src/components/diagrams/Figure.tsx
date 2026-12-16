import type { ReactNode } from "react";
import styles from "./Figure.module.css";

type FigureProps = {
  title: string;
  icon?: ReactNode;
  caption?: string;
  children: ReactNode;
};

export function Figure({ title, icon, caption, children }: FigureProps) {
  return (
    <figure aria-label={title} className={`not-prose ${styles.figure}`}>
      <div className={styles.body}>
        <div className={styles.title}>{icon}{title}</div>
        {children}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Illustration({ tint, children }: {
  tint: "blue" | "lav" | "mint" | "amber";
  children: ReactNode;
}) {
  return (
    <svg className={styles.art} viewBox="0 0 96 80" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="48" cy="40" r="39" stroke="none" fill={`var(--${tint})`} />
      {children}
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 16" className={className} aria-hidden="true" width="36" height="16"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8h31m-6-6 6 6-6 6" />
    </svg>
  );
}
