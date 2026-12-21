import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, getCategory, getLessonNav } from "@/lib/curriculum";
import MarkComplete from "@/components/MarkComplete";
import ReadingProgress from "@/components/ReadingProgress";
import { TableOfContentsDesktop, TableOfContentsMobile } from "@/components/TableOfContents";
import Quiz from "@/components/Quiz";
import { categoryCourse, JsonLd, FaqJsonLd, LessonQuizJsonLd } from "@/components/JsonLd";
import { QUIZZES } from "@/lib/quizzes";
import { projectPreview } from "@/lib/project-catalog";
import ProjectList from "@/components/ProjectList";
import type { Project } from "@/lib/projects/types";
import ShareButtons from "@/components/ShareButtons";
import BookmarkButton from "@/components/BookmarkButton";
import RelatedLessons from "@/components/RelatedLessons";
import LessonNotes from "@/components/LessonNotes";
import { lessonResourceComponents } from "@/components/LessonResources";
import type { MDXProps } from "mdx/types";
import LessonViewTracker from "@/components/LessonViewTracker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { LESSON_DATES } from "@/lib/lesson-dates";
import { AUTHOR } from "@/lib/author";
import { parseFaq } from "@/lib/faq";
import NarrationPlayer from "@/components/NarrationPlayer";
import { getLessonAudio } from "@/lib/lesson-audio";
import { fitTitle, clip, SITE_URL } from "@/lib/site";
import { lessonSeo } from "@/lib/lesson-seo";
import fs from "fs";
import path from "path";

type Props = { params: Promise<{ category: string; lesson: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return CATEGORIES.flatMap((cat) =>
    cat.lessons.map((l) => ({ category: cat.slug, lesson: l.slug }))
  );
}

const BASE = SITE_URL;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, lesson } = await params;
  try {
    const cat = getCategory(category);
    const lessonRef = cat?.lessons.find((l) => l.slug === lesson);
    const sourceCat = lessonRef?.sourceCategory ?? category;
    const canonical = `${BASE}/learn/${sourceCat}/${lesson}`;
    const mod = await import(`@/content/${sourceCat}/${lesson}.mdx`);
    const title = mod.lessonMeta?.title ?? lesson;
    const level = mod.lessonMeta?.level ?? "";
    const summary: string = mod.lessonMeta?.summary ?? "";
    // Search-result wording lives apart from the visible title (Rule 98).
    const seo = lessonSeo(sourceCat, lesson);
    const searchTitle = seo?.title ?? title;
    // Short summaries make thin snippets: add the level and topic.
    const description = clip(seo?.description ?? (summary.length < 70 ? `${summary} A free ${level ? level.toLowerCase() + " " : ""}lesson in ${cat?.title ?? "marketing"}.` : summary));
    const ogUrl = `${BASE}/api/og?title=${encodeURIComponent(title)}&category=${encodeURIComponent(cat?.title ?? "")}&level=${encodeURIComponent(level)}`;
    return {
      title: fitTitle(searchTitle),
      description,
      alternates: {
        // Cross-listed lessons canonicalize to their source category to avoid duplicate content
        canonical,
      },
      openGraph: {
        url: canonical,
        title: searchTitle,
        description,
        images: [{ url: ogUrl, width: 1200, height: 630, alt: title }],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: searchTitle,
        description,
        images: [ogUrl],
      },
    };
  } catch {
    return {};
  }
}

export default async function LessonPage({ params }: Props) {
  const { category, lesson } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  // Cross-listed lessons: MDX file lives in sourceCategory but appears in this category's URL
  const lessonRef = cat.lessons.find((l) => l.slug === lesson);
  const sourceCat = lessonRef?.sourceCategory ?? category;

  let LessonContent!: React.ComponentType<MDXProps>;
  let lessonMeta: { title: string; level: string; summary: string; relatedConcepts?: string[] } | undefined;
  try {
    const mod = await import(`@/content/${sourceCat}/${lesson}.mdx`);
    LessonContent = mod.default;
    lessonMeta = mod.lessonMeta;
  } catch {
    notFound();
  }

  // Estimate reading time, and pull the FAQ for FAQPage JSON-LD, from the raw MDX source
  let readTime = 5;
  let audio = null;
  let faq: { q: string; a: string }[] = [];
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "src", "content", sourceCat, `${lesson}.mdx`),
      "utf-8"
    );
    audio = getLessonAudio(sourceCat, lesson, raw);
    const text = raw
      .replace(/```[\s\S]*?```/g, "")
      .replace(/export const \w+ = \{[\s\S]*?\};/g, "")
      .replace(/<[^>]+>/g, " ");
    const words = text.split(/\s+/).filter(Boolean).length;
    readTime = Math.max(1, Math.ceil(words / 200));
    faq = parseFaq(raw);
  } catch {
    // fallback to default
  }

  const { prev, next } = getLessonNav(category, lesson);

  // Determine if this lesson has a quiz (cross-listed lessons share the quiz under sourceCategory key)
  const quizQuestions = QUIZZES[`${sourceCat}/${lesson}`];
  const hasQuiz = !!(quizQuestions && quizQuestions.length > 0);

  // Practice projects (PROJECTS_PLAN.md Stage 8): per-category modules under
  // src/lib/projects/ are dynamically imported here, one at a time, so a
  // category with no project module yet (most of them, in this Phase 1
  // pilot) never breaks the build (AGENTS.md Rule 37: never statically
  // import all category modules at once). Export name follows the
  // <SLUG_AS_UPPER_SNAKE>_PROJECTS convention (see scripts/build-projects-index.mjs).
  let lessonProjects: Project[] = [];
  try {
    const projectsMod = await import(`@/lib/projects/${sourceCat}`);
    const exportName = `${sourceCat.toUpperCase().replace(/-/g, "_")}_PROJECTS`;
    const projectsBySlug = projectsMod[exportName] as Record<string, Project[]> | undefined;
    lessonProjects = projectsBySlug?.[lesson] ?? [];
  } catch {
    // No project module exists yet for this category, lessonProjects stays empty.
  }
  const hasProjects = lessonProjects.length > 0;

  // JSON-LD URLs always point to the canonical (sourceCat) location so schema
  // signals do not contradict the canonical link when the lesson is viewed via
  // a cross-listed URL. The visible HTML breadcrumb still reflects the user's
  // actual navigation path (current category).
  const course = categoryCourse(getCategory(sourceCat) ?? cat);
  const sourceCatTitle = course.name;
  const [datePublished, dateModified] = LESSON_DATES[`${sourceCat}/${lesson}`] ?? [];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": ["Article", "LearningResource"],
    headline: lessonMeta?.title ?? lesson,
    name: lessonMeta?.title ?? lesson,
    description: lessonMeta?.summary ?? "",
    url: `${BASE}/learn/${sourceCat}/${lesson}`,
    author: { "@type": "Person", name: AUTHOR.name, url: `${BASE}${AUTHOR.url}`, sameAs: AUTHOR.sameAs },
    publisher: {
      "@type": "Organization",
      name: "Marketing Academy",
      url: BASE,
      logo: { "@type": "ImageObject", url: `${BASE}/logo.png`, width: 512, height: 512 },
    },
    educationalLevel: lessonMeta?.level ?? "Beginner",
    learningResourceType: "lesson",
    teaches: lessonMeta?.title ?? lesson,
    about: { "@type": "Thing", name: sourceCatTitle },
    inLanguage: "en",
    timeRequired: `PT${readTime}M`,
    isPartOf: course,
    image: `${BASE}/api/og?title=${encodeURIComponent(lessonMeta?.title ?? lesson)}&category=${encodeURIComponent(sourceCatTitle)}&level=${encodeURIComponent(lessonMeta?.level ?? "")}`,
    datePublished: datePublished && new Date(datePublished).toISOString(),
    dateModified: dateModified && new Date(dateModified).toISOString(),
    isAccessibleForFree: true,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "All Lessons", item: `${BASE}/learn` },
      { "@type": "ListItem", position: 3, name: sourceCatTitle, item: `${BASE}/learn/${sourceCat}` },
      { "@type": "ListItem", position: 4, name: lessonMeta?.title ?? lesson, item: `${BASE}/learn/${sourceCat}/${lesson}` },
    ],
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <FaqJsonLd entries={faq} />
      {hasQuiz && <LessonQuizJsonLd lessonUrl={articleLd.url} title={articleLd.name} />}
      <JsonLd data={breadcrumbLd} />
      <ReadingProgress articleId="lesson-article" />
      <LessonViewTracker
        categorySlug={category}
        slug={lesson}
        title={lessonMeta?.title ?? lesson}
        categoryTitle={cat.title}
        level={lessonMeta?.level}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-12">
          {/* Desktop ToC (LEFT) */}
          <TableOfContentsDesktop
            extraSections={[
              ...(hasQuiz ? [{ id: "quiz-section", text: "Test Your Knowledge" }] : []),
              ...(hasProjects ? [{ id: "projects-section", text: "Practice Projects" }] : []),
            ]}
          />

          {/* Main column */}
          <div className="lesson-reader flex-1 min-w-0 max-w-3xl mx-auto xl:mx-0">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] mb-6 flex-wrap">
              <Link href="/learn" className="hover:text-[var(--foreground)] transition-colors">
                All Topics
              </Link>
              <ChevronRight size={14} />
              <Link
                href={`/learn/${category}`}
                className="hover:text-[var(--foreground)] transition-colors"
              >
                {cat.title}
              </Link>
              <ChevronRight size={14} strokeWidth={1.5} />
              <span className="text-[var(--foreground)] truncate">{lessonMeta?.title}</span>
            </nav>

            {/* Title block — docs-style single meta line instead of scattered
                badges/pills. */}
            <header className="mb-8">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] mb-4">
                {lessonMeta?.title}
              </h1>
              {lessonMeta?.summary && (
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed mb-4">
                  {lessonMeta.summary}
                </p>
              )}
              <Link href={AUTHOR.url} className="inline-flex items-center gap-2 w-fit mb-4 group">
                <span aria-hidden="true" className="flex items-center justify-center w-7 h-7 rounded-full bg-[var(--muted)] border border-[var(--border)] font-data text-xs font-semibold text-[var(--accent)]">
                  {AUTHOR.initials}
                </span>
                <span className="text-sm font-ui-sans text-[var(--muted-foreground)]">
                  By <span className="text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">{AUTHOR.name}</span>
                </span>
              </Link>
              <div className="flex items-center gap-2 flex-wrap font-data text-xs tabular-nums text-[var(--muted-foreground)]">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span>{lessonMeta?.level}</span>
                <span>&middot;</span>
                <span>{readTime} min read</span>
                {hasProjects && (
                  <>
                    <span>&middot;</span>
                    <span>{lessonProjects.length} project{lessonProjects.length === 1 ? "" : "s"}</span>
                  </>
                )}
                <span>&middot;</span>
                <span>{cat.title}</span>
                {dateModified && (
                  <>
                    <span>&middot;</span>
                    <time dateTime={dateModified}>
                      Updated {new Date(dateModified).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
                    </time>
                  </>
                )}
              </div>
              <div className="mt-5 flex lg:hidden flex-wrap items-center gap-3">
                <MarkComplete
                  category={sourceCat}
                  slug={lesson}
                  nextHref={next ? `/learn/${next.categorySlug}/${next.slug}` : undefined}
                  nextTitle={next?.title}
                />
                <BookmarkButton category={sourceCat} slug={lesson} title={lessonMeta?.title ?? lesson} />
                <ShareButtons title={lessonMeta?.title ?? lesson} url={`${BASE}/learn/${category}/${lesson}`} />
              </div>
            </header>

            {audio && <NarrationPlayer kind="lesson" key={audio.src} {...audio} />}

            {/* Mobile ToC */}
            <TableOfContentsMobile
              extraSections={[
                ...(hasQuiz ? [{ id: "quiz-section", text: "Test Your Knowledge" }] : []),
                ...(hasProjects ? [{ id: "projects-section", text: "Practice Projects" }] : []),
              ]}
            />

            {/* MDX content */}
            <article id="lesson-article" className="prose prose-slate max-w-none">
              <LessonContent components={lessonResourceComponents(sourceCat, lesson)} />
            </article>

            {/* Practice: Quiz / Projects / Notes as a matched set of
                accordion cards (docs-style redesign, Session 75). Quiz has no
                self-collapse of its own, so it gets a native <details> shell;
                ProjectList and LessonNotes already own their open/close state
                and are styled to match. Quiz defaults open since it gates
                MarkComplete (see MarkComplete's locked-click handler, which
                force-opens #quiz-accordion before scrolling to it). */}
            <div className="mt-10 flex flex-col gap-3">
              {hasQuiz && (
                <details
                  id="quiz-accordion"
                  open
                  className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-semibold text-sm">
                    <span>Test Your Knowledge · {quizQuestions.length} questions</span>
                    <ChevronRight
                      size={16}
                      className="details-chevron shrink-0 text-[var(--muted-foreground)] transition-transform"
                    />
                  </summary>
                  <div className="px-5 pb-5 pt-1 border-t border-[var(--border)]">
                    <Quiz questions={quizQuestions!} category={sourceCat} slug={lesson} lessonTitle={lessonMeta?.title ?? lesson} />
                  </div>
                </details>
              )}

              {hasProjects && <ProjectList projects={lessonProjects.map(projectPreview)} category={sourceCat} />}

              <LessonNotes category={sourceCat} slug={lesson} />
            </div>

            {category === "tools" && (
              <div className="mt-10 p-4 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
                <h3 className="font-medium text-sm mb-1">
                  Comparing platforms for your stack?
                </h3>
                <p className="text-xs text-[var(--muted-foreground)] mb-2">
                  Compare features, pricing, and pros/cons side-by-side.
                </p>
                <Link
                  href="/compare"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  Compare Tools <ChevronRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            )}

            <RelatedLessons category={category} slug={lesson} slugs={lessonMeta?.relatedConcepts} />

            <nav aria-label="Previous and next lessons" className="grid grid-cols-2 gap-3 mt-8">
              {prev ? (
                <Link
                  href={`/learn/${prev.categorySlug}/${prev.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lesson-nav-card group flex flex-col p-4 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--muted)]/50 transition-colors col-span-1"
                >
                  <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)] mb-1">
                    <ChevronLeft size={14} strokeWidth={1.5} /> Previous
                  </span>
                  <span className="font-medium text-sm group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/learn/${next.categorySlug}/${next.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lesson-nav-card group flex flex-col p-4 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--muted)]/50 transition-colors col-span-1 text-right"
                >
                  <span className="flex items-center justify-end gap-1 text-xs text-[var(--muted-foreground)] mb-1">
                    Next <ChevronRight size={12} />
                  </span>
                  <span className="font-medium text-sm group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </div>

          {/* Sticky Right Study Rail (Desktop, A+B Hybrid) */}
          <aside className="hidden lg:block lg:w-72 shrink-0">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 space-y-4">
                <p className="font-data text-xs text-[var(--accent)]">
                  Study workspace
                </p>
                <div className="flex flex-col gap-2.5">
                  <MarkComplete
                    category={sourceCat}
                    slug={lesson}
                    nextHref={next ? `/learn/${next.categorySlug}/${next.slug}` : undefined}
                    nextTitle={next?.title}
                  />
                  <div className="flex items-center gap-2 flex-wrap">
                    <BookmarkButton category={sourceCat} slug={lesson} title={lessonMeta?.title ?? lesson} />
                    <ShareButtons title={lessonMeta?.title ?? lesson} url={`${BASE}/learn/${category}/${lesson}`} />
                  </div>
                </div>
                <div className="pt-3 border-t border-[var(--border)] space-y-1.5 text-xs font-ui-sans">
                  {hasQuiz && (
                    <a href="#quiz-accordion" className="block text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors">
                      Jump to quiz (4/5 to pass) →
                    </a>
                  )}
                  {hasProjects && (
                    <a href="#projects-section" className="block text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors">
                      Practice projects ({lessonProjects.length}) →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </>
  );
}
