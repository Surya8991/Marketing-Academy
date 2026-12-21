import type { Metadata } from "next";
import Link from "next/link";
import { HubBreadcrumb } from "@/components/JsonLd";
import PageMasthead from "@/components/PageMasthead";
import { AUTHOR } from "@/lib/author";
import { pageShare } from "@/lib/site";

const title = "How we write and check sources";

export const metadata: Metadata = {
  title,
  ...pageShare(
    "/editorial-policy",
    "How Marketing Academy checks claims, distinguishes company results from practice examples, uses AI and corrects lessons and articles.",
    title,
  ),
};

export default function EditorialPolicy() {
  return (
    <>
      <HubBreadcrumb name={title} path="/editorial-policy" />
      <PageMasthead left="Marketing Academy · Editorial policy" right="Sources and corrections" />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.1] text-balance">
          {title}
        </h1>
        <p className="mt-6 mb-10 text-lg leading-relaxed text-muted-foreground">
          A company reports that sales rose after a website redesign. Did the redesign cause the increase?
          That depends on what the company measured and what else changed. Here’s how we handle that
          distinction in Marketing Academy lessons and articles.
        </p>
        <div className="prose prose-slate max-w-none">
          <h2>Where the evidence comes from</h2>
          <p>
            We look for the original study, company results, regulator guidance or product documentation.
            When checking a number, we compare the wording against the source and look at the period,
            population and baseline. A result from one company can be useful without being a forecast for yours.
          </p>
          <p>
            In the <Link href="/learn/seo/zero-click-search">zero-click search lesson</Link>, for example,
            a search with no result click could mean the person found the answer or tried a different query.
            The click data alone cannot tell us which happened.
          </p>
          <h2>How to read a worked example</h2>
          <p>
            We use hypothetical numbers to let you practise a decision. The
            {" "}<Link href="/learn/fundamentals/flywheel">retention exercise</Link> gives you a cost and
            a number of renewals so you can work out the gain. Substitute your own figures before setting a budget.
          </p>
          <h2>What we use AI for</h2>
          <p>
            AI tools help draft and revise material, flag claims for review and narrate articles.
            A flagged claim is a starting point for checking the evidence. An AI-generated answer
            is not a source for a statistic.
          </p>
          <h2>How corrections work</h2>
          <p>
            We review the library in batches. Some lessons still await a full check, and some
            linked sources may be unavailable. When evidence falls short, we narrow the claim,
            replace the example or remove the figure. We also check related quizzes and projects
            for the same error.
          </p>
          <p>
            To flag an issue, use the contact links on
            {" "}<Link href={AUTHOR.url}>{AUTHOR.name}’s profile</Link>. Include the page address,
            the sentence in question and a link to the source if you have one.
          </p>
        </div>
      </article>
    </>
  );
}
