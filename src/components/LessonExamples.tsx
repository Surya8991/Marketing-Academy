"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Check, ChevronLeft, ChevronRight, CodeXml, Copy, WrapText } from "lucide-react";
import s from "./LessonExamples.module.css";

function CopyButton({ source, label }: { source: RefObject<HTMLElement | null>; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2600);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    const el = source.current;
    if (!el) return;
    try {
      await navigator.clipboard.writeText(el.textContent ?? "");
      setState("copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setState("manual");
    }
  }

  const Icon = state === "copied" ? Check : Copy;
  const text = state === "copied" ? "Copied" : state === "manual" ? "Copy manually" : "Copy";
  return (
    <button type="button" onClick={copy} aria-label={state === "idle" ? "Copy " + label : text}>
      <Icon size={16} aria-hidden="true" /><span role="status">{text}</span>
    </button>
  );
}

export function ExampleLink({ label, value }: { label: string; value: string }) {
  const source = useRef<HTMLElement>(null);
  return (
    <div className={`not-prose ${s.example}`}>
      <div className={s.toolbar}>
        <strong>{label}</strong>
        <CopyButton source={source} label={label} />
      </div>
      <code ref={source}>
        {value.split(/(?=&)/).map((part, i) => (
          <span key={i}>{i > 0 && <wbr />}{part}</span>
        ))}
      </code>
    </div>
  );
}

export function CodeExample({ children, language }: { children: ReactNode; language: string }) {
  const source = useRef<HTMLPreElement>(null);
  const [wrap, setWrap] = useState(true);
  return (
    <div className={`not-prose ${s.example}`}>
      <div className={s.toolbar}>
        <strong><CodeXml size={17} aria-hidden="true" />{language}</strong>
        <div className={s.actions}>
          <button type="button" aria-pressed={wrap} onClick={() => setWrap(value => !value)}>
            <WrapText size={16} aria-hidden="true" />Wrap
          </button>
          <CopyButton source={source} label="code" />
        </div>
      </div>
      <pre ref={source} data-wrap={wrap} tabIndex={wrap ? undefined : 0}>{children}</pre>
    </div>
  );
}

export function LessonTable({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const el = viewport.current!;
    function measure() {
      const left = el.scrollLeft > 1;
      const right = el.scrollWidth - el.clientWidth - el.scrollLeft > 1;
      setEdges(old => old.left === left && old.right === right ? old : { left, right });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(el.querySelector("table")!);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  function move(direction: number) {
    const el = viewport.current!;
    const pinned = el.querySelector("th")?.getBoundingClientRect().width ?? 0;
    el.scrollBy({ left: direction * Math.max(64, el.clientWidth - pinned - 24) });
  }

  const overflow = edges.left || edges.right;
  return (
    <div className={`not-prose ${s.table}`} data-left={edges.left} data-right={edges.right}>
      {overflow && (
        <div className={s.toolbar}>
          <strong>Scroll for more</strong>
          <div className={s.actions}>
            <button type="button" disabled={!edges.left} aria-label="Scroll table left" onClick={() => move(-1)}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" disabled={!edges.right} aria-label="Scroll table right" onClick={() => move(1)}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <div className={s.viewport} ref={viewport} tabIndex={overflow ? 0 : undefined}
        role={overflow ? "region" : undefined} aria-label={overflow ? "Scrollable table" : undefined}>
        {children}
      </div>
    </div>
  );
}
