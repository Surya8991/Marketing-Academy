import { buildCommandIndex } from "@/lib/commandIndex";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildCommandIndex(), { headers: { "X-Robots-Tag": "noindex" } });
}
