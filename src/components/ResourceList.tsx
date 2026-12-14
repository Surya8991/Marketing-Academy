import { resolveResources, type Resource } from "@/lib/lesson-resources";
import LessonResourcesClient from "./LessonResourcesClient";
import { ExternalLink } from "lucide-react";

type Props = { category?: string; slug?: string; resources: Resource[] };

export default function ResourceList({ category, slug, resources }: Props) {
  const { data, searches } = resolveResources(resources, category, slug);
  return (
    <aside className="not-prose my-8" aria-label="Lesson resources">
      <LessonResourcesClient data={data} />
      {searches.length > 0 && (
        <div className="mt-4 text-sm">
          <p className="font-medium">Search YouTube channels by topic</p>
          <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            {searches.map(({ url, language, channel }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-2 text-[var(--accent)] hover:underline">
                  {language} · {channel} <ExternalLink size={13} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
