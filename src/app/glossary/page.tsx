import { pageShare } from "@/lib/site";
import type { Metadata } from "next";
import GlossaryClient from "./GlossaryClient";
import { GLOSSARY_TERMS } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Marketing Glossary",
  alternates: { canonical: "/glossary" },
  ...pageShare(`Plain-English definitions for ${GLOSSARY_TERMS.length} essential marketing terms: CTR, CAC, LTV, ROAS, CRO, SEO, brand, copywriting, social media, and more. The reference every marketer needs.`, "Marketing Glossary"),
};

export default function GlossaryPage() {
  return <GlossaryClient />;
}
