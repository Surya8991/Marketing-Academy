"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useSearchIndex } from "@/lib/useSearchIndex";
import type { CommandEntry } from "@/lib/commandIndex";
import { COMMAND_PALETTE_EVENT } from "@/lib/events";
import { useFocusTrap } from "@/lib/useFocusTrap";

const TYPE_BADGE: Record<CommandEntry["type"], { label: string; style: React.CSSProperties }> = {
  lesson: {
    label: "Lesson",
    style: {
      background: "rgba(147, 51, 234, 0.15)",
      color: "rgba(147, 51, 234, 0.9)",
      border: "1px solid rgba(147, 51, 234, 0.3)",
    },
  },
  glossary: {
    label: "Glossary",
    style: {
      background: "rgba(37, 99, 235, 0.15)",
      color: "rgba(37, 99, 235, 0.9)",
      border: "1px solid rgba(37, 99, 235, 0.3)",
    },
  },
  tool: {
    label: "Tool",
    style: {
      background: "rgba(22, 163, 74, 0.15)",
      color: "rgba(22, 163, 74, 0.9)",
      border: "1px solid rgba(22, 163, 74, 0.3)",
    },
  },
  track: {
    label: "Track",
    style: {
      background: "rgba(234, 88, 12, 0.15)",
      color: "rgba(234, 88, 12, 0.9)",
      border: "1px solid rgba(234, 88, 12, 0.3)",
    },
  },
  article: {
    label: "Article",
    style: { background: "var(--lav)", color: "var(--accent)", border: "1px solid var(--border)" },
  },
  project: {
    label: "Project",
    style: {
      background: "rgba(13, 148, 136, 0.15)",
      color: "var(--foreground)",
      border: "1px solid rgba(13, 148, 136, 0.3)",
    },
  },
  nav: {
    label: "Nav",
    style: {
      background: "rgba(100, 116, 139, 0.15)",
      color: "var(--muted-foreground)",
      border: "1px solid rgba(100, 116, 139, 0.3)",
    },
  },
};

const MAX_RESULTS = 8;

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Traps Tab focus inside the palette and restores focus to the trigger on close.
  useFocusTrap(dialogRef, open);

  const { search, failed, retry } = useSearchIndex(open);
  const results = useMemo(
    () => open && search ? search(query, "palette").slice(0, MAX_RESULTS) : [],
    [open, query, search],
  );

  const openPalette = useCallback(() => {
    setOpen(true);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  // Listen for the custom event fired by Nav / Cmd+K handler
  useEffect(() => {
    const handler = () => openPalette();
    window.addEventListener(COMMAND_PALETTE_EVENT, handler);
    return () => window.removeEventListener(COMMAND_PALETTE_EVENT, handler);
  }, [openPalette]);

  // Keyboard: Escape closes, arrow keys move selection, Enter navigates
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (results.length > 0) setActiveIndex((i) => Math.min(i + 1, results.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (failed) retry();
        else if (results[activeIndex]) {
          // Trigger the same link as a mouse click, including new-tab behavior.
          listRef.current?.querySelector<HTMLAnchorElement>('[aria-selected="true"]')?.click();
        }
        return;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, results, activeIndex, closePalette, failed, retry]);

  // Reset active index when results change
  useEffect(() => {
    setActiveIndex(0);
  }, [results]);

  // Scroll active item into view
  useEffect(() => {
    if (!listRef.current) return;
    const active = listRef.current.children[activeIndex] as HTMLElement | undefined;
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "10vh",
        background: "rgba(0, 0, 0, 0.45)",
        backdropFilter: "blur(2px)",
      }}
      onMouseDown={(e) => {
        // Close when clicking the backdrop (not the modal itself)
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div
        ref={dialogRef}
        style={{
          width: "100%",
          maxWidth: 600,
          margin: "0 16px",
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(0,0,0,0.25)",
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={true}
            aria-controls="cmd-palette-listbox"
            aria-activedescendant={results[activeIndex] ? `cmd-option-${activeIndex}` : undefined}
            aria-autocomplete="list"
            aria-label="Search the academy"
            placeholder="Search lessons, articles, tracks, projects, tools…"
            className="min-w-0"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              fontSize: 16,
              color: "var(--foreground)",
            }}
          />
          <kbd
            style={{
              padding: "2px 6px",
              fontSize: 11,
              color: "var(--muted-foreground)",
              background: "var(--muted)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              lineHeight: 1.5,
              flexShrink: 0,
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div
          ref={listRef}
          id="cmd-palette-listbox"
          role="listbox"
          aria-label="Search results"
          style={{
            listStyle: "none",
            margin: 0,
            padding: "6px 0",
            maxHeight: 380,
            overflowY: "auto",
          }}
        >
          {results.length === 0 ? (
            <div
              style={{
                padding: "20px 16px",
                textAlign: "center",
                color: "var(--muted-foreground)",
                fontSize: 14,
              }}
            >
              {failed ? <button onClick={retry}>Search unavailable. Retry</button>
                : !search ? "Loading search…"
                : <>No results for &ldquo;{query}&rdquo;. Try a broader word, like &ldquo;SEO&rdquo; or &ldquo;email&rdquo;.</>}
            </div>
          ) : (
            results.map((entry, i) => {
              const badge = TYPE_BADGE[entry.type];
              const isActive = i === activeIndex;
              return (
                <Link
                  key={entry.href}
                  href={entry.href}
                  target={entry.type === "project" || entry.type === "lesson" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  prefetch={false}
                  tabIndex={-1}
                  id={`cmd-option-${i}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={closePalette}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 16px",
                    cursor: "pointer",
                    background: isActive ? "var(--muted)" : "transparent",
                    transition: "background 0.1s",
                  }}
                >
                  {/* Type badge */}
                  <span
                    style={{
                      ...badge.style,
                      fontSize: 10,
                      fontWeight: 600,
                      padding: "2px 7px",
                      borderRadius: 999,
                      letterSpacing: "0.05em",
                      flexShrink: 0,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {badge.label}
                  </span>

                  {/* Title + subtitle */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--foreground)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {entry.title}
                    </div>
                    {entry.subtitle && (
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--muted-foreground)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          marginTop: 1,
                        }}
                      >
                        {entry.subtitle}
                      </div>
                    )}
                  </div>

                  {/* Arrow hint on active */}
                  {isActive && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--muted-foreground)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ flexShrink: 0 }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                </Link>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div
          style={{
            display: "flex",
            gap: 16,
            padding: "8px 16px",
            borderTop: "1px solid var(--border)",
            fontSize: 11,
            color: "var(--muted-foreground)",
          }}
        >
          <span>
            <kbd
              style={{
                padding: "1px 5px",
                background: "var(--muted)",
                border: "1px solid var(--border)",
                borderRadius: 3,
                marginRight: 4,
              }}
            >
              ↑↓
            </kbd>
            navigate
          </span>
          <span>
            <kbd
              style={{
                padding: "1px 5px",
                background: "var(--muted)",
                border: "1px solid var(--border)",
                borderRadius: 3,
                marginRight: 4,
              }}
            >
              ↵
            </kbd>
            open
          </span>
          <span>
            <kbd
              style={{
                padding: "1px 5px",
                background: "var(--muted)",
                border: "1px solid var(--border)",
                borderRadius: 3,
                marginRight: 4,
              }}
            >
              esc
            </kbd>
            close
          </span>
        </div>
      </div>
    </div>
  );
}
