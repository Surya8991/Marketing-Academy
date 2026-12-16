"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sprout, Briefcase, Rocket, ShoppingCart, User, Cpu, PenTool, Smartphone } from "lucide-react";
import { ONBOARDED_KEY as STORAGE_KEY, PROGRESS_CHANGED_EVENT } from "@/lib/events";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { setCertName } from "@/lib/cert-name";
import { getProfile, saveProfile } from "@/lib/profile";

const GOALS = [
  { Icon: Sprout, label: "Totally new to marketing", href: "/tracks/marketing-foundations" },
  { Icon: Briefcase, label: "Get my first marketing job", href: "/tracks/first-marketing-job" },
  { Icon: Rocket, label: "Grow a B2B startup", href: "/tracks/b2b-marketer" },
  { Icon: ShoppingCart, label: "Scale an e-commerce store", href: "/tracks/ecommerce-growth" },
  { Icon: User, label: "Market my own product/service", href: "/tracks/solo-founder" },
  { Icon: Cpu, label: "Use AI in my marketing", href: "/tracks/ai-first-marketer" },
  { Icon: PenTool, label: "Build a content audience", href: "/tracks/content-creator" },
  { Icon: Smartphone, label: "Master social media", href: "/tracks/social-media-manager" },
];

export default function OnboardingModal() {
  const pathname = usePathname();
  if (pathname === "/digest/confirm") return null;
  return <OnboardingContent pathname={pathname} />;
}

function OnboardingContent({ pathname }: { pathname: string }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  // Suppress on lesson pages — a learner who arrived via a direct link
  // (e.g. from Google) is already engaged; the modal is just in the way.
  const skipOnboarding = /^\/learn\/[^/]+\/[^/]+/.test(pathname)
    || pathname.startsWith("/u/") || pathname === "/profile/sharing";

  useEffect(() => {
    setMounted(true);
    if (skipOnboarding) {
      setVisible(false);
      return;
    }
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        // Give the learner time to look around first rather than interrupting
        // on arrival; the goal modal appears after a 90s dwell (between 1 and
        // 2 minutes). If they've since dismissed/onboarded in another tab, the
        // re-check below keeps it from popping up anyway.
        const timer = setTimeout(() => {
          try {
            if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
          } catch {
            /* localStorage blocked, skip onboarding rather than crash the page */
          }
        }, 90_000);
        return () => clearTimeout(timer);
      }
    } catch {
      /* localStorage blocked, skip onboarding rather than crash the page */
    }
  }, [skipOnboarding]);

  // Traps Tab focus inside the modal and restores focus to the trigger on close.
  useFocusTrap(dialogRef, visible);

  // Esc closes, matching CommandPalette's convention. Locks body scroll while open.
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleSkip();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // handleSkip intentionally omitted: the listener only needs to (re)bind
    // when the modal opens/closes, not on every render that recreates it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!mounted || !visible) return null;

  // Captures the light "name + goal" persona (IMPROVEMENT_PLAN #24) at the
  // moment the learner commits to a path, rather than a separate step,
  // keeps onboarding to the one screen it's always been. Name rides
  // cert-name.ts (already syncs/auto-fills the certificate, Rule 18: one
  // key, one owner); goal is stored as profile.primaryGoal.
  function saveLightProfile(goalLabel?: string) {
    const trimmed = name.trim();
    if (trimmed) setCertName(trimmed);
    if (goalLabel) saveProfile({ ...getProfile(), primaryGoal: goalLabel });
  }

  function handleGoal(href: string, label: string) {
    saveLightProfile(label);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
      window.dispatchEvent(new CustomEvent(PROGRESS_CHANGED_EVENT));
    } catch {
      /* localStorage blocked, modal will just reappear next visit */
    }
    setVisible(false);
    router.push(href);
  }

  function handleSkip() {
    saveLightProfile();
    try {
      localStorage.setItem(STORAGE_KEY, "1");
      window.dispatchEvent(new CustomEvent(PROGRESS_CHANGED_EVENT));
    } catch {
      /* localStorage blocked, modal will just reappear next visit */
    }
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-modal-title"
      onClick={handleSkip}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0, 0, 0, 0.6)",
        padding: "1rem",
      }}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--card)",
          color: "var(--foreground)",
          maxWidth: 480,
          width: "100%",
          maxHeight: "100%",
          overflowY: "auto",
          borderRadius: "1rem",
          padding: "2rem",
          border: "1px solid var(--border)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        <h2
          id="onboarding-modal-title"
          style={{
            margin: "0 0 0.375rem",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "var(--foreground)",
          }}
        >
          What&apos;s your goal?
        </h2>
        <p
          style={{
            margin: "0 0 1.25rem",
            fontSize: "0.95rem",
            color: "var(--muted-foreground)",
          }}
        >
          We&apos;ll suggest the best starting path.
        </p>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          aria-label="Your name (optional)"
          maxLength={80}
          style={{
            width: "100%",
            padding: "0.625rem 0.875rem",
            borderRadius: "0.625rem",
            border: "1px solid var(--border)",
            background: "var(--background)",
            color: "var(--foreground)",
            fontSize: "0.9rem",
            marginBottom: "1rem",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.75rem",
          }}
        >
          {GOALS.map(({ Icon, label, href }) => (
            <button
              key={href}
              onClick={() => handleGoal(href, label)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "0.5rem",
                padding: "0.875rem 1rem",
                background: "var(--background)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
                borderRadius: "0.625rem",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: 500,
                textAlign: "left",
                lineHeight: 1.3,
                transition: "border-color 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.background = "var(--muted)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.background = "var(--background)";
              }}
            >
              <Icon size={16} strokeWidth={1.5} style={{ color: "var(--muted-foreground)" }} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "1.25rem" }}>
          <button
            onClick={handleSkip}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "0.85rem",
              color: "var(--muted-foreground)",
              textDecoration: "underline",
              padding: "0.25rem 0.5rem",
            }}
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
