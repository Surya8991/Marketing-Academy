import { projectCatalog } from "@/lib/project-catalog";

export const dynamic = "force-static";

export function GET() {
  return Response.json(projectCatalog, { headers: { "X-Robots-Tag": "noindex" } });
}
