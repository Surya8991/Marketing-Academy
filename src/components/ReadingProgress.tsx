"use client";
import { useEffect, useRef } from "react";

export default function ReadingProgress({ articleId }: { articleId?: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = articleId ? document.getElementById(articleId) : null;
    let frame = 0;
    let offset = 0;
    function update() {
      frame = 0;
      const doc = document.documentElement;
      const bounds = article?.getBoundingClientRect();
      const distance = bounds ? offset - bounds.top : doc.scrollTop;
      const total = (bounds ? bounds.height + offset : doc.scrollHeight) - doc.clientHeight;
      const pct = total > 0 ? Math.min(1, Math.max(0, distance / total)) : Number(distance >= 0);
      if (bar.current) bar.current.style.transform = `scaleX(${pct})`;
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      offset = article ? parseFloat(getComputedStyle(article).scrollMarginTop) || 0 : 0;
      onScroll();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    if (article) observer.observe(article);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [articleId]);

  return (
    <div
      ref={bar}
      aria-hidden
      className="reading-progress"
      style={{ width: "100%", transform: "scaleX(0)" }}
    />
  );
}
