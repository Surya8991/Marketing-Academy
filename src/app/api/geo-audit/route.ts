import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { authConfigured } from "@/lib/env";
import { db } from "@/server/db/client";
import { checkGeoAuditAccess } from "@/server/geo-audit-access";
import { fetchPublicText } from "@/server/public-fetch";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Gemini via its OpenAI-compatible endpoint, keyed by a Google AI Studio API key.
// `-latest` alias so the model doesn't 404 when a pinned version is retired.
const LLM_BASE = "https://generativelanguage.googleapis.com/v1beta/openai";
const MODEL = "gemini-flash-lite-latest";

const SYSTEM_PROMPT = `You are a GEO (Generative Engine Optimization) auditor. GEO is about making content discoverable and citable by AI models like ChatGPT, Claude, Gemini, and Perplexity.

When given a webpage's text content, evaluate it across these 6 dimensions and return ONLY valid JSON:

{
  "scores": {
    "entity_coverage": <0-100>,
    "citability": <0-100>,
    "structured_data": <0-100>,
    "direct_answers": <0-100>,
    "brand_signals": <0-100>,
    "content_depth": <0-100>
  },
  "overall": <0-100>,
  "grade": "A" | "B" | "C" | "D" | "F",
  "summary": "<2-3 sentence summary of the page's GEO readiness>",
  "wins": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "gaps": ["<gap 1>", "<gap 2>", "<gap 3>"],
  "quick_fixes": [
    { "action": "<what to do>", "impact": "high" | "medium" | "low", "effort": "high" | "medium" | "low" }
  ]
}

Scoring guide:
- entity_coverage: Does the content name specific people, tools, brands, stats, dates? (LLMs cite entities)
- citability: Is there original research, unique data, clear authorship, or quotable claims?
- structured_data: Are there lists, tables, step-by-step guides, FAQ-style Q&A?
- direct_answers: Does the page answer questions directly with specific, factual statements?
- brand_signals: Is the brand/author clearly identified and consistent?
- content_depth: Is the content comprehensive enough to be a definitive source on the topic?

Return ONLY the JSON object, no markdown, no explanation.`;

export async function POST(req: NextRequest) {
  const session = authConfigured() ? await auth() : null;
  const denied = await checkGeoAuditAccess(db, session?.user);
  if (denied) return denied;

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "llm_not_configured" }, { status: 503 });
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const url = (rawBody as Record<string, unknown>)?.url;
  if (!url || typeof url !== "string") {
    return Response.json({ error: "url_required" }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return Response.json({ error: "invalid_url" }, { status: 400 });
  }
  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return Response.json({ error: "invalid_url" }, { status: 400 });
  }
  // Private/reserved targets are rejected inside fetchPublicText, on every redirect hop.
  let pageText: string;
  try {
    pageText = await fetchPublicText(url);
  } catch (e) {
    // fetchPublicText only throws fixed codes, never upstream text.
    return Response.json({ error: "fetch_failed", detail: (e as Error).message }, { status: 422 });
  }

  const llmRes = await fetch(`${LLM_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Audit this page content:\n\nURL: ${url}\n\n---\n\n${pageText}` },
      ],
      stream: false,
      temperature: 0.1,
    }),
  });

  if (!llmRes.ok) {
    return Response.json({ error: "llm_error" }, { status: 502 });
  }

  const llmData = await llmRes.json();
  const raw: string = llmData?.choices?.[0]?.message?.content ?? "";
  if (!raw) {
    return Response.json({ error: "invalid_llm_response" }, { status: 502 });
  }

  let result: unknown;
  try {
    const cleaned = raw.replace(/^```json?\n?/, "").replace(/\n?```$/, "").trim();
    result = JSON.parse(cleaned);
  } catch {
    return Response.json({ error: "parse_failed" }, { status: 502 });
  }

  return Response.json({ ok: true, url, result });
}
