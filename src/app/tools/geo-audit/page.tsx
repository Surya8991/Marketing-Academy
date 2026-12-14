import GeoAuditClient from "./GeoAuditClient";
import { shareImage } from "@/lib/site";
import { emailAuthConfigured } from "@/lib/env";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/geo-audit" },
  title: "GEO Auditor - Score Any Page for AI Citability",
  description:
    "Sign in to audit a public page for AI citability. Review its sources, structure and direct answers, then get practical suggestions.",
  openGraph: {
    title: "GEO Auditor | Marketing Academy",
    description:
      "Score any URL for AI citability. Entity coverage, structured data, direct answers, and more - all the signals LLMs look for.",
    type: "website",
    images: shareImage("GEO Auditor").images,
  },
  twitter: shareImage("GEO Auditor").twitter,
};

export default function GeoAuditPage() {
  return <GeoAuditClient signInAvailable={emailAuthConfigured()} />;
}
