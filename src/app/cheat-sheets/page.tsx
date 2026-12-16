import { pageShare, SITE_URL } from "@/lib/site";
import { HubBreadcrumb, ItemList } from "@/components/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/lib/curriculum";
import { CategoryIcon } from "@/lib/ui-icons";

export const metadata: Metadata = {
  title: "Marketing Cheat Sheets",
  ...pageShare("/cheat-sheets", "Printable quick reference cards for every marketing category. Get the key concepts, frameworks, and tactics for SEO, paid ads, email, analytics, and more, one page per topic.", "Marketing Cheat Sheets"),
};

const hoverCSS = `
.cheat-sheet-link-card {
  transition: box-shadow 0.15s ease, transform 0.15s ease;
}
.cheat-sheet-link-card:hover {
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}
`;

const featured = { title: "Digital Marketing Formulas and Benchmarks", path: "/digital-marketing-cheat-sheet" };

export default function CheatSheetsPage() {
  return (
    <>
    <HubBreadcrumb name="Marketing Cheat Sheets" path="/cheat-sheets" />
    <ItemList name="Marketing Cheat Sheets" items={[
      { "@type": "LearningResource", name: featured.title, url: SITE_URL + featured.path },
      ...CATEGORIES.map(({ title, slug }) => ({
        "@type": "LearningResource", name: title, url: SITE_URL + "/cheat-sheets/" + slug,
      })),
    ]} />
    <style dangerouslySetInnerHTML={{ __html: hoverCSS }} />
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 600,
            color: "var(--foreground)",
            marginBottom: "1rem",
          }}
        >
          Marketing Cheat Sheets
        </h1>
        <p
          style={{
            fontSize: "1.125rem",
            color: "var(--muted-foreground)",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Quick reference cards for every marketing category. Each sheet covers
          the key concepts, frameworks, and tactics you need. Print one before a
          meeting or review before an interview.
        </p>
      </div>

      {/* Featured: All-in-one cheat sheet */}
      <Link href={featured.path} style={{ textDecoration: "none", display: "block", marginBottom: "2.5rem" }}>
        <div
          className="cheat-sheet-link-card"
          style={{
            background: "var(--accent)",
            color: "var(--accent-foreground)",
            borderRadius: "14px",
            padding: "1.75rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 600, opacity: 0.8, marginBottom: "0.4rem" }}>
              All-in-one quick reference
            </div>
            <div style={{ fontSize: "1.3rem", fontWeight: 600, lineHeight: 1.2, marginBottom: "0.5rem" }}>
              {featured.title}
            </div>
            <p style={{ margin: 0, opacity: 0.85, fontSize: "0.9rem", lineHeight: 1.5, maxWidth: "480px" }}>
              Print a single reference for common formulas and 2025 benchmarks, or choose a topic below.
            </p>
          </div>
          <div style={{ fontSize: "0.9rem", fontWeight: 600, whiteSpace: "nowrap", opacity: 0.9 }}>
            View &amp; Print →
          </div>
        </div>
      </Link>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
          gap: "1.5rem",
        }}
      >
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/cheat-sheets/${cat.slug}`}
            style={{ textDecoration: "none" }}
          >
            <div
              className="cheat-sheet-link-card"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "1.5rem",
                cursor: "pointer",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {/* Emoji + title row */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <CategoryIcon slug={cat.slug} size={28} className="text-[var(--accent)]" />
                <div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: "var(--foreground)",
                      lineHeight: 1.3,
                    }}
                  >
                    {cat.title}
                  </h2>
                  <p
                    style={{
                      margin: "0.25rem 0 0",
                      fontSize: "0.8rem",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {cat.lessons.length} lesson{cat.lessons.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              {/* Tagline */}
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.5,
                  flexGrow: 1,
                }}
              >
                {cat.tagline}
              </p>

              {/* Button */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: "var(--accent)",
                  color: "var(--accent-foreground)",
                  padding: "0.5rem 1rem",
                  borderRadius: "6px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  alignSelf: "flex-start",
                }}
              >
                View Cheat Sheet
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
    </>
  );
}
