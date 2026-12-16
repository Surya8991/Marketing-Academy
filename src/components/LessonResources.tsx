import ResourceListForLesson from "./ResourceList";
import type { Resource } from "@/lib/lesson-resources";
import { isValidElement, type ComponentPropsWithoutRef } from "react";
import { CodeExample, LessonTable } from "./LessonExamples";

// MDX supplies the authored links. The lesson route supplies the canonical ID.
export function lessonResourceComponents(category: string, slug: string) {
  return {
    ResourceList({ resources }: { resources: Resource[] }) {
      return <ResourceListForLesson resources={resources} category={category} slug={slug} />;
    },
    table(props: ComponentPropsWithoutRef<"table">) {
      return <LessonTable><table {...props} /></LessonTable>;
    },
    pre({ children }: ComponentPropsWithoutRef<"pre">) {
      const name = isValidElement<{ className?: string }>(children) ? children.props.className : "";
      const language = name?.match(/\blanguage-(\S+)/)?.[1].toUpperCase() ?? "Code";
      return <CodeExample language={language}>{children}</CodeExample>;
    },
  };
}
