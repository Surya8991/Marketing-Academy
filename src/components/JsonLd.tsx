import { SITE_URL } from "@/lib/site";

type SchemaNode = { "@type": string | string[] } & Record<string, unknown>;

export function JsonLd({ data }: { data: SchemaNode }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}

// Google checks nested Article.isPartOf courses independently of the category page.
export function categoryCourse(category: { slug: string; title: string; description: string }) {
  return {
    "@type": "Course",
    name: category.title,
    description: category.description,
    url: SITE_URL + "/learn/" + category.slug,
    provider: { "@type": "Organization", name: "Marketing Academy", url: SITE_URL },
  };
}

// Describe what the learner can take without publishing answer keys in search metadata.
export function LessonQuizJsonLd({ lessonUrl, title }: { lessonUrl: string; title: string }) {
  return <JsonLd data={{
    "@type": "Quiz",
    name: title + " quiz",
    url: lessonUrl + "#quiz-section",
    isPartOf: { "@type": "LearningResource", name: title, url: lessonUrl },
    assesses: title,
    isAccessibleForFree: true,
  }} />;
}

// A course award, never a claim that an individual has earned a certificate.
export function completionCredential(track: { slug: string; title: string }) {
  return {
    "@type": "EducationalOccupationalCredential",
    name: track.title + " certificate of completion",
    credentialCategory: "Certificate of completion",
    url: SITE_URL + "/certificates/" + track.slug,
    creator: { "@type": "Organization", name: "Marketing Academy", url: SITE_URL },
  };
}

export function FaqJsonLd({ entries }: { entries: { q: string; a: string }[] }) {
  if (entries.length < 2) return null;
  return <JsonLd data={{
    "@type": "FAQPage",
    mainEntity: entries.map(({ q, a }) => ({
      "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }} />;
}

export function HubBreadcrumb({ name, path }: { name: string; path: string }) {
  return <JsonLd data={{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: SITE_URL + path },
    ],
  }} />;
}

export function ItemList({ name, items, total = items.length }: {
  name: string;
  items: (SchemaNode & { url: string })[];
  total?: number;
}) {
  return <JsonLd data={{
    "@type": "ItemList",
    name,
    numberOfItems: total,
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, item })),
  }} />;
}
