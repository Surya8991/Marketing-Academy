import ResourceListForLesson from "./ResourceList";
import type { Resource } from "@/lib/lesson-resources";

// MDX supplies the authored links. The lesson route supplies the canonical ID.
export function lessonResourceComponents(category: string, slug: string) {
  return {
    ResourceList({ resources }: { resources: Resource[] }) {
      return <ResourceListForLesson resources={resources} category={category} slug={slug} />;
    },
  };
}
