"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import {
  Menu, X, Search, BookOpen, ChevronDown, ChevronRight, Bookmark,
  GraduationCap, LayoutGrid, Brain, Map,
  BookMarked, FileText, Mic2, Wrench,
  SlidersHorizontal, Trophy, Settings, Library, Zap, ClipboardCheck, Briefcase,
  Compass, Radio, TrendingUp, Megaphone, RotateCcw, LogIn, LogOut, User, ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CATEGORY_INDEX } from "@/lib/category-index";
import { CategoryIcon } from "@/lib/ui-icons";
import { TOPIC_GROUPS } from "@/lib/topic-groups";
import ThemeToggle from "@/components/ThemeToggle";
import StreakBadge from "@/components/StreakBadge";
import { COMMAND_PALETTE_EVENT } from "@/lib/events";

/**
 * Nav reorganized: 5 top-level items -> 4 (Topics, Learn, Resources, About).
 * "Progress" folded into "Learn" as a labeled section. Small screens have
 * a direct search link in the menu. "Resources" split into Reference
 * vs. Tools sections so GEO Auditor / Compare Tools (interactive utilities)
 * read distinctly from Glossary / Interview Prep (study material).
 */
const LEARN_SECTIONS = [
  {
    tabLabel: "Learn",
    tabIcon: BookOpen,
    items: [
      { href: "/projects",     label: "Practice Projects", icon: ClipboardCheck, desc: "Hands-on work for real companies" },
      { href: "/tracks",       label: "Learning Tracks",   icon: Map,            desc: "Structured paths by goal" },
      { href: "/quizzes",      label: "Quizzes",           icon: Brain,          desc: "Test your knowledge" },
      { href: "/cheat-sheets", label: "Cheat Sheets",      icon: FileText,       desc: "Quick-reference study aids" },
      { href: "/certificates", label: "Certificates",      icon: GraduationCap,  desc: "Prove your skills" },
    ],
  },
  {
    tabLabel: "Your Progress",
    tabIcon: Trophy,
    items: [
      { href: "/portfolio",    label: "My Portfolio", icon: Briefcase,  desc: "Completed projects as evidence" },
      { href: "/skill-map",    label: "Skill Map",    icon: LayoutGrid, desc: "See your progress by category" },
      { href: "/achievements", label: "Achievements", icon: Trophy,     desc: "Badges and XP milestones" },
      { href: "/review",       label: "Review Queue", icon: RotateCcw,  desc: "Spaced repetition on quiz misses" },
    ],
  },
];

const RESOURCE_SECTIONS = [
  {
    tabLabel: "Reference",
    tabIcon: BookMarked,
    items: [
      { href: "/blog",                label: "Blog",              icon: FileText,   desc: "Articles and practical guides" },
      { href: "/glossary",            label: "Glossary",          icon: BookMarked, desc: "Marketing terms A-Z" },
      { href: "/interview-questions", label: "Interview Prep",    icon: Mic2,       desc: "Ace your marketing interview" },
      { href: "/resources",           label: "Curated Resources", icon: Library,    desc: "Newsletters, books, communities" },
    ],
  },
  {
    tabLabel: "Tools",
    tabIcon: Wrench,
    items: [
      { href: "/tools",           label: "Tools Directory", icon: Wrench,            desc: "Best marketing tools" },
      { href: "/compare",         label: "Compare Tools",   icon: SlidersHorizontal, desc: "Side-by-side tool comparison" },
      { href: "/tools/geo-audit", label: "GEO Auditor",     icon: Zap,               desc: "Score any URL for AI citability" },
    ],
  },
];

const GROUP_ICONS: Record<string, typeof Compass> = {
  "Foundations & Strategy": Compass,
  "Channels": Radio,
  "Growth & Data": TrendingUp,
  "Outreach & Events": Megaphone,
};

type DropId = "topics" | "learn" | "resources" | "account" | null;

function isActiveHref(pathname: string, href: string) {
  if (href === "/cheat-sheets") {
    return pathname.startsWith("/cheat-sheets") || pathname.startsWith("/digital-marketing-cheat-sheet");
  }
  return pathname.startsWith(href);
}

/**
 * `authConfigured` is computed by the root layout (a server component) via
 * @/lib/env's emailAuthConfigured() (IMPROVEMENT_PLAN #26, Gmail-SMTP
 * magic-link is the enabled path, not Google) and threaded down as a prop,
 * this file is "use client" and can't read server-only env vars itself.
 * Without it the sign-in link rendered on deployments with no email-auth env
 * vars set, sending the visitor to /login only to find sign-in unavailable
 * there too. Mirrors /login/page.tsx's own emailAuthConfigured() check.
 */
export default function Nav({ authConfigured = false }: { authConfigured?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<DropId>(null);
  const [activeGroup, setActiveGroup] = useState<string>(TOPIC_GROUPS[0].label);
  const [activeLearnTab, setActiveLearnTab] = useState<string>(LEARN_SECTIONS[0].tabLabel);
  const [activeResourceTab, setActiveResourceTab] = useState<string>(RESOURCE_SECTIONS[0].tabLabel);
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDrop(null);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      if (e.key === "/" && (e.metaKey || e.ctrlKey) && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        router.push("/search");
      }
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_EVENT));
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [router]);

  useEffect(() => {
    if (!openDrop && !mobileOpen) return;
    function closeOutside(e: Event) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDrop(null);
        setMobileOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      navRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      setOpenDrop(null);
      setMobileOpen(false);
    }
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [openDrop, mobileOpen]);

  function toggle(id: DropId) {
    setMobileOpen(false);
    setOpenDrop((prev) => (prev === id ? null : id));
  }

  const onLearn = pathname.startsWith("/learn");

  const signedIn = status === "authenticated" && Boolean(session?.user);
  const sessionUser = session?.user as { isAdmin?: boolean; isSuperAdmin?: boolean } | undefined;
  const canSeeAdmin = Boolean(sessionUser?.isAdmin || sessionUser?.isSuperAdmin);
  // One shared row style for every item in the unified user menu.
  const menuItemCls =
    "flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors";
  // Mobile menu: Topics/Learn/Resources are native <details> accordions, collapsed
  // by default, so the phone menu opens short instead of dumping all 21 topics.
  const mobileAccordionCls = "group border-b border-[var(--border)]";
  const mobileSummaryCls =
    "flex items-center justify-between gap-2 px-1 py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-semibold text-[var(--foreground)]";
  const mobileLinkCls = (active: boolean) =>
    cn(
      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
      active ? "bg-[var(--accent)]/15 text-[var(--foreground)]" : "text-[var(--foreground)] hover:bg-[var(--muted)]"
    );

  const learnActive = LEARN_SECTIONS.some((s) => s.items.some((i) => isActiveHref(pathname, i.href)));
  const resourceActive = RESOURCE_SECTIONS.some((s) => s.items.some((i) => isActiveHref(pathname, i.href)));

  const dropBtn = (id: DropId, label: string, active: boolean) => (
    <button
      onClick={() => toggle(id)}
      aria-expanded={openDrop === id}
      className={cn(
        "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
        active || openDrop === id
          ? "bg-[var(--muted)] text-[var(--foreground)]"
          : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]"
      )}
    >
      {label}
      <ChevronDown
        size={14}
        className={cn("transition-transform", openDrop === id && "rotate-180")}
      />
    </button>
  );

  // Two-pane flyout (sidebar of section tabs + that section's items), same pattern as
  // the Topics mega menu below. Anchored to the full header via the caller, never to
  // the trigger button, so it can't overflow the viewport (Rule 75).
  const megaMenu = (
    sections: typeof LEARN_SECTIONS,
    activeTab: string,
    setActiveTab: (label: string) => void
  ) => {
    const active = sections.find((s) => s.tabLabel === activeTab) ?? sections[0];
    return (
      <div className="absolute left-4 sm:left-6 lg:left-8 top-full mt-2 w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl max-h-[calc(100dvh-5rem)] overflow-y-auto hidden lg:flex">
        {/* Sidebar: section tabs */}
        <div className="w-48 shrink-0 border-r border-[var(--border)] bg-[var(--muted)]/30 p-2">
          {sections.map((section) => {
            const TabIcon = section.tabIcon;
            const isActive = section.tabLabel === activeTab;
            return (
              <button
                key={section.tabLabel}
                onMouseEnter={() => setActiveTab(section.tabLabel)}
                aria-pressed={isActive}
                onClick={() => setActiveTab(section.tabLabel)}
                className={cn(
                  "w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm font-medium text-left transition-colors",
                  isActive
                    ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--card)]/60 hover:text-[var(--foreground)]"
                )}
              >
                <TabIcon size={14} className={cn("shrink-0", isActive ? "text-[var(--accent)]" : "")} />
                <span className="truncate flex-1">{section.tabLabel}</span>
                <ChevronDown size={12} className="shrink-0 -rotate-90 opacity-50" />
              </button>
            );
          })}
        </div>

        {/* Content: active tab's items */}
        <div className="flex-1 min-w-0 p-2">
          {active.items.map((item) => {
            const Icon = item.icon;
            const itemActive = isActiveHref(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  itemActive
                    ? "bg-[var(--accent)]/10 text-[var(--foreground)]"
                    : "hover:bg-[var(--muted)] text-[var(--foreground)]"
                )}
              >
                <Icon size={16} className="shrink-0 mt-0.5 text-[var(--accent)]" />
                <div>
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">{item.desc}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <header ref={navRef} className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" width={28} height={28} alt="" className="rounded-md" />
          <span className="hidden sm:inline">Marketing Academy</span>
          <span className="sm:hidden font-semibold">Academy</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-0.5 relative">

          {/* Topics dropdown trigger (panel itself is anchored to the full header below,
              not to this button, so it never overflows the viewport when Topics sits
              near the left edge of a wide screen) */}
          <div className="relative">
            {dropBtn("topics", "Topics", onLearn)}
          </div>

          {/* Learn dropdown trigger (panel anchored to the full header below) */}
          <div className="relative">
            {dropBtn("learn", "Learn", learnActive)}
          </div>

          {/* Resources dropdown trigger (panel anchored to the full header below) */}
          <div className="relative">
            {dropBtn("resources", "Resources", resourceActive)}
          </div>

          {/* About */}
          <Link
            href="/about"
            className={cn(
              "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
              pathname.startsWith("/about")
                ? "bg-[var(--muted)] text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]"
            )}
          >
            About
          </Link>
        </nav>

        {/* Topics mega menu panel — a two-pane flyout (sidebar of discipline tabs on
            the left, that group's topics on the right), anchored to the full header
            (not the small Topics button) so its left edge always lines up with the
            page's left padding and it never overflows the viewport on wide screens. */}
        {openDrop === "topics" && (
          <div className="absolute left-4 sm:left-6 lg:left-8 top-full mt-2 w-[min(780px,calc(100vw-2rem))] rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl max-h-[calc(100dvh-5rem)] overflow-y-auto hidden lg:flex">
            {/* Sidebar: discipline tabs */}
            <div className="w-52 shrink-0 border-r border-[var(--border)] bg-[var(--muted)]/30 p-2">
              <p className="px-2.5 pt-1.5 pb-2 text-xs text-[var(--muted-foreground)] font-semibold">
                Browse
              </p>
              {TOPIC_GROUPS.map((group) => {
                const GroupIcon = GROUP_ICONS[group.label] ?? Compass;
                const active = group.label === activeGroup;
                return (
                  <button
                    key={group.label}
                    onMouseEnter={() => setActiveGroup(group.label)}
                    aria-pressed={active}
                    onClick={() => setActiveGroup(group.label)}
                    className={cn(
                      "w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[13px] font-medium text-left transition-colors",
                      active
                        ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--card)]/60 hover:text-[var(--foreground)]"
                    )}
                  >
                    <GroupIcon size={14} className={cn("shrink-0", active ? "text-[var(--accent)]" : "")} />
                    <span className="flex-1 leading-tight">{group.label}</span>
                    <ChevronDown size={12} className="shrink-0 -rotate-90 opacity-50" />
                  </button>
                );
              })}
            </div>

            {/* Content: active group's topics */}
            <div className="flex-1 min-w-0 p-3.5">
              <p className="px-1 pb-2 text-xs text-[var(--muted-foreground)] font-semibold">
                {activeGroup}
              </p>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                {TOPIC_GROUPS.find((g) => g.label === activeGroup)?.slugs.map((slug) => {
                  const cat = CATEGORY_INDEX.find((c) => c.slug === slug);
                  if (!cat) return null;
                  const active = pathname.startsWith(`/learn/${slug}`);
                  return (
                    <Link
                      key={slug}
                      href={`/learn/${slug}`}
                      className={cn(
                        "flex items-start gap-2 px-2 py-2 rounded-lg transition-colors",
                        active
                          ? "bg-[var(--accent)]/10 text-[var(--foreground)]"
                          : "hover:bg-[var(--muted)] text-[var(--foreground)]"
                      )}
                    >
                      <CategoryIcon slug={cat.slug} size={18} className="shrink-0 mt-0.5 text-[var(--muted-foreground)]" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium leading-snug">{cat.title}</div>
                        <div className="text-xs text-[var(--muted-foreground)]">
                          {cat.lessonCount} lessons
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-2 pt-3 border-t border-[var(--border)] flex items-center justify-between">
                <Link
                  href="/learn"
                  className="flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:opacity-80 transition-opacity"
                >
                  Browse all topics
                  <ChevronDown size={13} className="-rotate-90" />
                </Link>
                <Link
                  href="/skill-map"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium hover:bg-[var(--muted)] transition-colors"
                >
                  <Map size={13} />
                  My progress map
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Learn mega menu panel — same two-pane pattern as Topics, anchored to the
            full header so it never overflows the viewport (Rule 75). */}
        {openDrop === "learn" && megaMenu(LEARN_SECTIONS, activeLearnTab, setActiveLearnTab)}

        {/* Resources mega menu panel — same two-pane pattern as Topics. */}
        {openDrop === "resources" && megaMenu(RESOURCE_SECTIONS, activeResourceTab, setActiveResourceTab)}

        {/* Actions */}
        <div className="flex items-center gap-1">
          <StreakBadge />
          <button
            onClick={() => window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_EVENT))}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors border border-[var(--border)]"
            aria-label="Open command palette"
            title="Command palette (Ctrl+K)"
          >
            <Search size={13} />
            <kbd className="font-sans">⌘K</kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/learn/fundamentals/what-is-marketing"
            className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-medium hover:opacity-90 transition-opacity ml-1"
          >
            <BookOpen size={14} />
            Start Learning
          </Link>
          {/* Unified user menu, Profile, Bookmarks, Settings, account, admin and
              auth all live in one control so the actions bar stays a single icon
              instead of four. /profile, /bookmarks and /settings work for guests
              too; the account/sign-in rows adapt to auth state. Desktop only, on
              mobile the hamburger menu below already carries all of these. */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => toggle("account")}
              aria-expanded={openDrop === "account"}
              aria-label="Account menu"
              className="flex items-center justify-center w-8 h-8 rounded-full overflow-hidden border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
            >
              {signedIn && session?.user?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={session.user.image} alt="" className="w-full h-full object-cover" />
              ) : (
                <User size={16} className="text-[var(--muted-foreground)]" />
              )}
            </button>
            {openDrop === "account" && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-2xl max-h-[calc(100dvh-5rem)] overflow-y-auto py-1">
                {signedIn && (
                  <div className="px-4 pt-2 pb-2.5 border-b border-[var(--border)] mb-1">
                    <p className="text-xs font-medium text-[var(--muted-foreground)]">Signed in as</p>
                    <p className="text-sm font-medium truncate">{session?.user?.email}</p>
                  </div>
                )}
                <Link href="/profile" onClick={() => setOpenDrop(null)} className={menuItemCls}>
                  <User size={15} className="text-[var(--muted-foreground)]" />
                  Profile
                </Link>
                <Link href="/bookmarks" onClick={() => setOpenDrop(null)} className={menuItemCls}>
                  <Bookmark size={15} className="text-[var(--muted-foreground)]" />
                  Bookmarks
                </Link>
                <Link href="/settings" onClick={() => setOpenDrop(null)} className={menuItemCls}>
                  <Settings size={15} className="text-[var(--muted-foreground)]" />
                  Settings
                </Link>
                {signedIn ? (
                  <>
                    <Link href="/account" onClick={() => setOpenDrop(null)} className={cn(menuItemCls, "border-t border-[var(--border)] mt-1")}>
                      <RotateCcw size={15} className="text-[var(--muted-foreground)]" />
                      Account &amp; sync
                    </Link>
                    {canSeeAdmin && (
                      <Link href="/admin" onClick={() => setOpenDrop(null)} className={menuItemCls}>
                        <ShieldCheck size={15} className="text-[var(--muted-foreground)]" />
                        Admin
                      </Link>
                    )}
                    <button
                      onClick={() => { setOpenDrop(null); void signOut(); }}
                      className={cn(menuItemCls, "w-full text-left")}
                    >
                      <LogOut size={15} className="text-[var(--muted-foreground)]" />
                      Sign out
                    </button>
                  </>
                ) : status !== "loading" && authConfigured ? (
                  <Link href="/login" onClick={() => setOpenDrop(null)} className={cn(menuItemCls, "border-t border-[var(--border)] mt-1")}>
                    <LogIn size={15} className="text-[var(--muted-foreground)]" />
                    Sign in
                  </Link>
                ) : null}
              </div>
            )}
          </div>
          <button
            onClick={() => { setOpenDrop(null); setMobileOpen((v) => !v); }}
            className="lg:hidden p-2 rounded-md text-[var(--muted-foreground)] hover:bg-[var(--muted)] transition-colors"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Main" className="lg:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 pt-3 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto">

          {/* Primary CTA first */}
          <Link
            href="/learn/fundamentals/what-is-marketing"
            className="flex items-center justify-center gap-1.5 w-full px-4 py-2.5 mb-3 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-medium"
          >
            <BookOpen size={14} />
            Start Learning
          </Link>

          <Link href="/search" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname === "/search")}>
            <Search size={16} aria-hidden="true" />
            Search the academy
          </Link>

          {/* Topics, Learn, Resources are collapsed accordions so the menu opens
              short (all 21 topics behind one tap instead of a long inline dump). */}
          <details className={mobileAccordionCls}>
            <summary className={mobileSummaryCls}>
              <span className="flex items-center gap-2"><LayoutGrid size={16} className="text-[var(--accent)]" /> Topics</span>
              <ChevronRight size={16} className="details-chevron text-[var(--muted-foreground)] transition-transform" />
            </summary>
            <div className="pb-3">
              {TOPIC_GROUPS.map((group) => (
                <div key={group.label} className="mb-3">
                  <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1.5 px-1 font-semibold">
                    {group.label}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {group.slugs.map((slug) => {
                      const cat = CATEGORY_INDEX.find((c) => c.slug === slug);
                      if (!cat) return null;
                      const active = pathname.startsWith(`/learn/${slug}`);
                      return (
                        <Link
                          key={slug}
                          href={`/learn/${slug}`}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                            active
                              ? "bg-[var(--accent)]/15 text-[var(--foreground)]"
                              : "text-[var(--foreground)] hover:bg-[var(--muted)]"
                          )}
                        >
                          <CategoryIcon slug={cat.slug} size={16} className="text-[var(--muted-foreground)]" />
                          <span className="font-medium text-xs truncate">{cat.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              <Link
                href="/learn"
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] text-sm font-medium hover:bg-[var(--muted)] transition-colors"
              >
                <LayoutGrid size={14} />
                All Topics
              </Link>
            </div>
          </details>

          <details className={mobileAccordionCls}>
            <summary className={mobileSummaryCls}>
              <span className="flex items-center gap-2"><BookOpen size={16} className="text-[var(--accent)]" /> Learn</span>
              <ChevronRight size={16} className="details-chevron text-[var(--muted-foreground)] transition-transform" />
            </summary>
            <div className="pb-2">
              {LEARN_SECTIONS.map((section) => (
                <div key={section.tabLabel} className="mb-2">
                  <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1 px-1 font-semibold">
                    {section.tabLabel}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link key={item.href} href={item.href} className={mobileLinkCls(isActiveHref(pathname, item.href))}>
                          <Icon size={16} className="text-[var(--accent)]" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </details>

          <details className={mobileAccordionCls}>
            <summary className={mobileSummaryCls}>
              <span className="flex items-center gap-2"><Wrench size={16} className="text-[var(--accent)]" /> Resources</span>
              <ChevronRight size={16} className="details-chevron text-[var(--muted-foreground)] transition-transform" />
            </summary>
            <div className="pb-2">
              {RESOURCE_SECTIONS.map((section) => (
                <div key={section.tabLabel} className="mb-2">
                  <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1 px-1 font-semibold">
                    {section.tabLabel}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link key={item.href} href={item.href} className={mobileLinkCls(isActiveHref(pathname, item.href))}>
                          <Icon size={16} className="text-[var(--accent)]" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </details>

          {/* Personal + account (direct, not collapsed, the primary reason to
              open the menu on your own dashboard) */}
          <div className="flex flex-col gap-1 pt-3">
            <Link href="/profile" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname.startsWith("/profile"))}>
              <User size={16} className="text-[var(--muted-foreground)]" />
              Profile
            </Link>
            <Link href="/bookmarks" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname.startsWith("/bookmarks"))}>
              <Bookmark size={16} className="text-[var(--muted-foreground)]" />
              Bookmarks
            </Link>
            <Link href="/settings" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname.startsWith("/settings"))}>
              <Settings size={16} className="text-[var(--muted-foreground)]" />
              Settings
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname.startsWith("/about"))}>
              <FileText size={16} className="text-[var(--muted-foreground)]" />
              About
            </Link>
            {/* Auth: the desktop sign-in lives in the user menu (hidden on mobile),
                so this is the only phone path to sign in / account / admin. */}
            {status === "authenticated" && session?.user ? (
              <>
                <Link href="/account" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname.startsWith("/account"))}>
                  <RotateCcw size={16} className="text-[var(--muted-foreground)]" />
                  Account &amp; sync
                </Link>
                {canSeeAdmin && (
                  <Link href="/admin" onClick={() => setMobileOpen(false)} className={mobileLinkCls(pathname.startsWith("/admin"))}>
                    <ShieldCheck size={16} className="text-[var(--muted-foreground)]" />
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => { setMobileOpen(false); void signOut(); }}
                  className={cn(mobileLinkCls(false), "w-full text-left")}
                >
                  <LogOut size={16} className="text-[var(--muted-foreground)]" />
                  Sign out
                </button>
              </>
            ) : status !== "loading" && authConfigured ? (
              <Link href="/login" onClick={() => setMobileOpen(false)} className={cn(mobileLinkCls(false), "w-full text-left")}>
                <LogIn size={16} className="text-[var(--muted-foreground)]" />
                Sign in
              </Link>
            ) : null}
          </div>
        </nav>
      )}
    </header>
  );
}
