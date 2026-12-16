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
  ArrowRight, RotateCcw, LogIn, LogOut, User, ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND_ICON } from "@/lib/site";
import { CATEGORY_INDEX } from "@/lib/category-index";
import { CategoryIcon } from "@/lib/ui-icons";
import { TOPIC_GROUPS } from "@/lib/topic-groups";
import ThemeToggle from "@/components/ThemeToggle";
import StreakBadge from "@/components/StreakBadge";
import { COMMAND_PALETTE_EVENT } from "@/lib/events";

const LEARN_SECTIONS = [
  {
    tabLabel: "Learn and practice",
    items: [
      { href: "/learn",        label: "All Lessons",       icon: BookOpen,       desc: "Browse the full curriculum" },
      { href: "/projects",     label: "Practice Projects", icon: ClipboardCheck, desc: "Practice with company scenarios" },
      { href: "/tracks",       label: "Learning Tracks",   icon: Map,            desc: "Structured paths by goal" },
      { href: "/quizzes",      label: "Quizzes",           icon: Brain,          desc: "Test your knowledge" },
      { href: "/cheat-sheets", label: "Cheat Sheets",      icon: FileText,       desc: "Quick-reference study aids" },
      { href: "/certificates", label: "Certificates",      icon: GraduationCap,  desc: "Prove your skills" },
    ],
  },
  {
    tabLabel: "Your Progress",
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
    items: [
      { href: "/blog",                label: "Blog",              icon: FileText,   desc: "Articles and practical guides" },
      { href: "/glossary",            label: "Glossary",          icon: BookMarked, desc: "Marketing terms A-Z" },
      { href: "/interview-questions", label: "Interview Questions",    icon: Mic2,       desc: "Practice with sample answers" },
      { href: "/interview-prep",      label: "Interview Prep",    icon: Briefcase,    desc: "Prepare for marketing roles" },
      { href: "/resources",           label: "Curated Resources", icon: Library,    desc: "Newsletters, books, communities" },
    ],
  },
  {
    tabLabel: "Tools",
    items: [
      { href: "/tools",           label: "Tools Directory", icon: Wrench,            desc: "Find tools by category" },
      { href: "/compare",         label: "Compare Tools",   icon: SlidersHorizontal, desc: "Side-by-side tool comparison" },
      { href: "/tools/geo-audit", label: "GEO Auditor",     icon: Zap,               desc: "Score any URL for AI citability" },
    ],
  },
];

type DropId = "topics" | "learn" | "resources" | "account" | null;

function isActiveHref(pathname: string, href: string) {
  if (href === "/cheat-sheets") {
    return pathname.startsWith("/cheat-sheets") || pathname.startsWith("/digital-marketing-cheat-sheet");
  }
  if (href === "/learn" || href === "/tools") return pathname === href;
  return pathname === href || pathname.startsWith(href + "/");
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

  const onLearn = pathname.startsWith("/learn/");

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
  const resourceActive = pathname === "/sitemap" || RESOURCE_SECTIONS.some((s) => s.items.some((i) => isActiveHref(pathname, i.href)));

  const dropBtn = (id: DropId, label: string, active: boolean) => (
    <button
      onClick={() => toggle(id)}
      aria-expanded={openDrop === id}
      aria-controls={openDrop === id ? "nav-" + id : undefined}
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

  // The header is the positioning context. Each disclosure follows its trigger in tab order.
  const panel = "absolute top-full mt-2 left-1/2 -translate-x-1/2 rounded-2xl border border-border bg-card shadow-xl max-h-[calc(100dvh-5rem)] overflow-auto";
  const menuLinks = (id: "learn" | "resources", sections: typeof LEARN_SECTIONS) => (
    <div id={"nav-" + id} className={cn(panel, "w-[min(46rem,calc(100vw-4rem))]")}>
      <div className="grid grid-cols-2 divide-x divide-border">
        {sections.map(section => (
          <div key={section.tabLabel} className="p-4">
            <p className="px-3 pt-1 pb-3 text-sm font-semibold text-muted-foreground">{section.tabLabel}</p>
            {section.items.map(({ href, icon: Icon, label, desc }) => (
              <Link key={href} href={href} prefetch={false}
                aria-current={pathname === href ? "page" : undefined}
                className={cn("flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-muted", isActiveHref(pathname, href) && "bg-muted")}>
                <Icon size={17} aria-hidden className="shrink-0 mt-0.5 text-accent" />
                <span className="text-sm font-medium">{label}
                  <span className="block text-xs mt-0.5 font-normal text-muted-foreground">{desc}</span>
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between bg-muted px-7 py-4 text-sm">
        <Link href="/search" className="flex items-center gap-2 hover:underline"><Search size={15} aria-hidden />Search the academy</Link>
        <Link href="/sitemap" prefetch={false} className="flex items-center gap-2 text-accent font-medium hover:underline">Browse the sitemap <ArrowRight size={15} aria-hidden /></Link>
      </div>
    </div>
  );

  return (
    <header ref={navRef}
      onClick={event => {
        if ((event.target as Element).closest("a")) {
          setMobileOpen(false);
          setOpenDrop(null);
        }
      }} className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND_ICON} width={28} height={28} alt="" className="rounded-md" />
          <span className="hidden sm:inline">Marketing Academy</span>
          <span className="sm:hidden font-semibold">Academy</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-0.5"
          onBlur={event => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && openDrop !== "account") setOpenDrop(null);
          }}>
          {dropBtn("topics", "Topics", onLearn)}
          {openDrop === "topics" && (
            <div id="nav-topics" className={cn(panel, "w-[calc(100%-4rem)]")}>
              <div className="grid grid-cols-4 gap-4 p-5">
                {TOPIC_GROUPS.map(group => (
                  <div key={group.label}>
                    <p className="px-2 pb-3 font-semibold text-sm text-muted-foreground">{group.label}</p>
                    {group.slugs.map(slug => {
                      const cat = CATEGORY_INDEX.find(c => c.slug === slug);
                      if (!cat) return null;
                      const href = "/learn/" + slug;
                      return (
                        <Link href={href} key={slug} prefetch={false}
                          aria-current={pathname === href ? "page" : undefined}
                          className={cn("flex items-start gap-2.5 px-2 py-2.5 text-sm font-medium rounded-lg hover:bg-muted",
                            isActiveHref(pathname, href) && "bg-muted")}>
                          <CategoryIcon slug={slug} size={16} className="shrink-0 mt-0.5 text-accent" />
                          {cat.title}
                          <span className="ml-auto text-xs leading-5 tabular-nums text-muted-foreground">{cat.lessonCount}<span className="sr-only"> lessons</span></span>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between bg-muted px-7 py-4 text-sm">
                <Link href="/learn" className="flex items-center gap-2 text-accent font-medium hover:underline">
                  Browse all {CATEGORY_INDEX.length} topics <ArrowRight size={15} aria-hidden />
                </Link>
                <Link href="/skill-map" className="flex items-center gap-2 hover:underline"><Map size={15} aria-hidden />My progress map</Link>
              </div>
            </div>
          )}
          {dropBtn("learn", "Learn", learnActive)}
          {openDrop === "learn" && menuLinks("learn", LEARN_SECTIONS)}
          {dropBtn("resources", "Resources", resourceActive)}
          {openDrop === "resources" && menuLinks("resources", RESOURCE_SECTIONS)}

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

        {/* Actions */}
        <div className="flex items-center gap-1">
          <div className="hidden min-[390px]:block lg:hidden xl:block"><StreakBadge /></div>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_EVENT))}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors border border-[var(--border)]"
            aria-label="Open command palette"
            title="Command palette (Ctrl+K)"
          >
            <Search size={14} />
            <span className="hidden xl:inline">Search</span>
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

          <Link href="/sitemap" prefetch={false} className={mobileLinkCls(pathname === "/sitemap")}>
            <Map size={16} aria-hidden /> Sitemap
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
                  <div className="grid min-[480px]:grid-cols-2 gap-1">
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
                          <CategoryIcon slug={cat.slug} size={16} className="shrink-0 text-muted-foreground" />
                          <span className="font-medium text-sm">{cat.title}</span>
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
