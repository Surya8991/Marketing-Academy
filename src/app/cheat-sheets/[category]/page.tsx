import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/curriculum";
import { CategoryIcon } from "@/lib/ui-icons";
import PrintButton from "./PrintButton";
import { pageShare, fitTitle, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return {
    title: fitTitle(`${cat.title} Cheat Sheet`),
    ...pageShare(`Printable quick reference for all ${cat.lessons.length} ${cat.title} lessons. Key concepts, frameworks, and tactics on one page.`, cat.title, "Cheat sheet"),
    alternates: { canonical: `/cheat-sheets/${category}` },
  };
}

const printCSS = `
@media print {
  nav, header, .no-print { display: none !important; }
  body { background: #fff !important; color: #000 !important; }
  .cheat-sheet-card { break-inside: avoid; page-break-inside: avoid; border: 1px solid #ccc !important; }
  .print-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; }
  a { color: inherit !important; text-decoration: none !important; }
  .cs-read-btn { display: none !important; }
}
.cheat-sheet-card {
  transition: border-color 0.18s, box-shadow 0.18s, transform 0.18s;
}
.cheat-sheet-card:hover {
  border-color: var(--accent) !important;
  box-shadow: 0 4px 20px rgba(79,70,229,0.12);
  transform: translateY(-2px);
}
.cs-read-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: auto;
  padding: 0.45rem 0.95rem;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--accent);
  text-decoration: none;
  transition: background 0.15s, border-color 0.15s;
  width: fit-content;
}
.cs-read-btn:hover {
  background: var(--accent);
  color: var(--accent-foreground);
  border-color: var(--accent);
}
`;

const levelColor: Record<string, string> = {
  Beginner: "var(--success)",
  Intermediate: "var(--warning)",
  Advanced: "var(--danger)",
};

const levelBg: Record<string, string> = {
  Beginner: "rgba(22,163,74,0.1)",
  Intermediate: "rgba(217,119,6,0.1)",
  Advanced: "rgba(220,38,38,0.1)",
};

export default async function CategoryCheatSheetPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const CS_BASE = SITE_URL;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: CS_BASE },
      { "@type": "ListItem", position: 2, name: "Cheat Sheets", item: `${CS_BASE}/cheat-sheets` },
      { "@type": "ListItem", position: 3, name: `${cat.title} Cheat Sheet`, item: `${CS_BASE}/cheat-sheets/${category}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <style dangerouslySetInnerHTML={{ __html: printCSS }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <CategoryIcon slug={cat.slug} size={32} className="text-[var(--accent)]" />
              <div>
                <h1
                  style={{
                    margin: 0,
                    fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    lineHeight: 1.2,
                  }}
                >
                  {cat.title} Cheat Sheet
                </h1>
                <p style={{ margin: "0.35rem 0 0", fontSize: "1rem", color: "var(--muted-foreground)" }}>
                  {cat.tagline}
                </p>
              </div>
            </div>
          </div>
          <div className="no-print">
            <PrintButton />
          </div>
        </div>

        <div
          className="print-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.25rem",
            marginBottom: "3rem",
          }}
        >
          {cat.lessons.map((lesson) => (
            <div
              key={lesson.slug}
              className="cheat-sheet-card"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                padding: "1.5rem 1.65rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {/* Level badge */}
              <span
                style={{
                  display: "inline-flex",
                  alignSelf: "flex-start",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: levelColor[lesson.level] ?? "var(--muted-foreground)",
                  background: levelBg[lesson.level] ?? "transparent",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "999px",
                  letterSpacing: "0.06em",
                }}
              >
                {lesson.level}
              </span>

              {/* Title */}
              <Link
                href={`/learn/${cat.slug}/${lesson.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  color: "var(--foreground)",
                  textDecoration: "none",
                  lineHeight: 1.35,
                }}
              >
                {lesson.title}
              </Link>

              {/* Summary */}
              <p
                style={{
                  margin: 0,
                  fontSize: "0.88rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.65,
                  flexGrow: 1,
                }}
              >
                {lesson.summary}
              </p>

              {/* CTA */}
              <Link
                href={`/learn/${cat.slug}/${lesson.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-read-btn no-print"
              >
                Read lesson &rarr;
              </Link>
            </div>
          ))}
        </div>

        <div className="no-print">
          <Link
            href="/cheat-sheets"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              color: "var(--muted-foreground)",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 500,
            }}
          >
            Back to all cheat sheets
          </Link>
        </div>
      </div>
    </>
  );
}


