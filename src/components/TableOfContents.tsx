"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { List, ChevronDown } from "lucide-react";

type Heading = { id: string; text: string; level: number };
type ExtraSection = { id: string; text: string };

function followSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(id);
  if (!target) return;
  event.currentTarget.closest("details")?.removeAttribute("open");
  const accordion = target.closest("details");
  if (accordion) accordion.open = true;
  // Leave fragment navigation and history to the browser.
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

function useHeadings(extraSections?: ExtraSection[]) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const article = document.querySelector("article.prose");
    if (!article) return;
    const nodes = article.querySelectorAll<HTMLElement>("h2, h3");
    const collected: Heading[] = [];
    nodes.forEach((node) => {
      const id = node.id || node.querySelector("a")?.getAttribute("id") || "";
      if (!id) return;
      collected.push({
        id,
        text: node.textContent?.trim() || "",
        level: node.tagName === "H2" ? 2 : 3,
      });
    });
    // Stage 8: append non-heading page sections (e.g. quiz, projects) so they
    // show up in the ToC and get scroll-spied like any other heading. These
    // rely on real DOM elements with matching ids existing on the page.
    if (extraSections && extraSections.length > 0) {
      extraSections.forEach((s) => {
        collected.push({ id: s.id, text: s.text, level: 2 });
      });
    }
    setHeadings(collected);
  }, [extraSections]);

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: [0, 1] }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  return { headings, activeId };
}

export function TableOfContentsDesktop({
  extraSections,
}: {
  extraSections?: ExtraSection[];
} = {}) {
  const { headings, activeId } = useHeadings(extraSections);
  // Reserve the desktop rail before hydration so deep links keep the same line wraps.
  if (!headings.length) return <aside aria-hidden="true" className="hidden xl:block w-44 shrink-0" />;
  if (headings.length < 2) return null;

  return (
    <aside className="hidden xl:block sticky top-24 self-start w-44 shrink-0">
      <p className="text-xs text-[var(--muted-foreground)] font-semibold mb-3">
        On this page
      </p>
      <nav aria-label="On this page" className="flex flex-col gap-0.5 max-h-[calc(100dvh-9rem)] overflow-y-auto">
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            onClick={event => followSection(event, h.id)}
            aria-current={activeId === h.id ? "location" : undefined}
            className={cn(
              "flex items-baseline gap-2 text-sm py-1 leading-snug transition-colors",
              h.level === 3 && "pl-3",
              activeId === h.id
                ? "text-[var(--accent)] font-medium"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            <span
              className={cn(
                "inline-block w-1 h-1 rounded-full shrink-0 translate-y-[-1px]",
                activeId === h.id ? "bg-[var(--accent)]" : "bg-[var(--border)]"
              )}
            />
            {h.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export function TableOfContentsMobile({
  extraSections,
}: {
  extraSections?: ExtraSection[];
} = {}) {
  const { headings } = useHeadings(extraSections);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // The summary appears after hydration, changing the position of deep links.
    if (!headings.length || !location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (!el?.closest(".lesson-reader") || el.id.startsWith("project-")) return;
    const hash = location.hash;
    let cancelled = false;
    let frame = 0;
    // Let the two rails and the loaded typeface settle before measuring the target.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        if (location.hash === hash) el.scrollIntoView({ behavior: "instant" });
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [headings]);
  if (headings.length < 2) return null;

  return (
    <div className="xl:hidden sticky top-16 z-20 bg-[var(--background)] mb-8">
      <details
        className="rounded-lg border border-[var(--border)] bg-[var(--muted)]/50"
        onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
      >
        <summary className="flex items-center gap-2 px-4 py-3 cursor-pointer text-sm font-medium select-none list-none [&::-webkit-details-marker]:hidden">
          <List size={15} />
          <span className="flex-1">On this page</span>
          <ChevronDown
            size={15}
            className={cn("transition-transform", open && "rotate-180")}
          />
        </summary>
        {/* Stage 7.8: cap mobile ToC height so it doesn't consume the whole viewport on long lessons */}
        <nav aria-label="On this page" className="px-4 pb-3 space-y-1 border-t border-[var(--border)] pt-3 max-h-[50vh] overflow-y-auto">
          {headings.map((h) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              onClick={event => followSection(event, h.id)}
              className={cn(
                "block text-sm py-2.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
                h.level === 3 && "pl-4"
              )}
            >
              {h.text}
            </a>
          ))}
        </nav>
      </details>
    </div>
  );
}
