import { pageShare, SITE_URL } from "@/lib/site";
import { HubBreadcrumb, JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import GlossaryClient from "./GlossaryClient";
import { GLOSSARY_TERMS } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Marketing Glossary",
  ...pageShare("/glossary", `Plain-English definitions for ${GLOSSARY_TERMS.length} essential marketing terms: CTR, CAC, LTV, ROAS, CRO, SEO, brand, copywriting, social media, and more. The reference every marketer needs.`, "Marketing Glossary"),
};

export default function GlossaryPage() {
  const url = SITE_URL + "/glossary";
  return (
    <>
      <HubBreadcrumb name="Marketing Glossary" path="/glossary" />
      <JsonLd data={{
        "@type": "DefinedTermSet",
        name: "Marketing Glossary",
        url,
        hasDefinedTerm: GLOSSARY_TERMS.map(({ term, definition, slug }) => ({
          "@type": "DefinedTerm", name: term, description: definition, url: url + "/" + slug,
        })),
      }} />
      <GlossaryClient />
    </>
  );
}
