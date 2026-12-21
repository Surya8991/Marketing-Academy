import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ReadingProgress from "@/components/ReadingProgress";
import { TableOfContentsDesktop, TableOfContentsMobile } from "@/components/TableOfContents";
import { AUTHOR } from "@/lib/author";
import { getAllPosts, getPostBySlug, getPostFaq, postSchemaDates } from "@/lib/blog";
import { getPostAudio } from "@/lib/article-audio";
import NarrationPlayer from "@/components/NarrationPlayer";
import { JsonLd, FaqJsonLd } from "@/components/JsonLd";
import { clip, fitTitle, shareImage, SITE_URL } from "@/lib/site";
import ArticleMeta, { tagLabel } from "../ArticleMeta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const { title } = post;
  const description = clip(post.description);
  const { images, twitter } = shareImage(title, tagLabel(post.tags[0]), "Article");
  const url = SITE_URL + "/blog/" + slug;
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article", title, description, url, images,
      publishedTime: post.publishedAt, modifiedTime: post.updatedAt,
      authors: [SITE_URL + AUTHOR.url], tags: post.tags.map(tagLabel),
    },
    twitter: { ...twitter, title, description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const { default: Content } = await import(`@/content/blog/${slug}.mdx`);
  const audio = getPostAudio(slug);
  const url = SITE_URL + "/blog/" + slug;
  const structured = [
    {
      "@type": "Article", "@id": url + "#post",
      headline: post.title, description: post.description, url,
      mainEntityOfPage: url,
      image: shareImage(post.title, tagLabel(post.tags[0]), "Article").images[0].url,
      author: { "@type": "Person", name: post.author, url: SITE_URL + AUTHOR.url, sameAs: AUTHOR.sameAs },
      publisher: { "@type": "Organization", name: "Marketing Academy", url: SITE_URL },
      ...postSchemaDates(post), keywords: post.tags.map(tagLabel),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Marketing Academy", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: SITE_URL + "/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  const related = getAllPosts().filter(other => other.slug !== slug && other.tags.some(t => post.tags.includes(t))).slice(0, 2);

  return (
    <>
      <ReadingProgress />
      {structured.map(item => <JsonLd key={item["@type"]} data={item} />)}
      <FaqJsonLd entries={getPostFaq(post)} />
      <div className="mx-auto max-w-[66rem] px-5 sm:px-8 py-10 sm:py-16">
        <header className="mx-auto max-w-3xl xl:mx-0">
          <nav aria-label="Article navigation" className="flex flex-wrap items-center gap-4 text-sm text-[var(--accent)]">
            <Link href="/blog" className="inline-flex gap-1 items-center hover:underline">
              <ArrowLeft size={16} aria-hidden="true" /> All articles
            </Link>
            <span aria-hidden="true" className="text-[var(--muted-foreground)]">/</span>
            {post.tags.map(tag => <Link key={tag} className="hover:underline" href={"/blog/tag/" + tag}>{tagLabel(tag)}</Link>)}
          </nav>
          <h1 className="mt-7 font-serif text-4xl sm:text-6xl tracking-tight leading-[1.08] text-balance">{post.title}</h1>
          <p className="mt-5 text-lg sm:text-xl text-pretty leading-relaxed text-[var(--muted-foreground)]">{post.description}</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 items-center">
            <Link href={AUTHOR.url} rel="author" className="text-sm font-medium hover:underline">By {post.author}</Link>
            <ArticleMeta post={post} full />
          </div>
          {audio ? <NarrationPlayer kind="article" key={audio.src} {...audio} /> : <hr className="mt-7 mb-8 border-border" />}
        </header>
        <div className="flex gap-12">
          <div className="mx-auto xl:mx-0 min-w-0 w-full max-w-3xl">
            <TableOfContentsMobile />
            <article className="prose prose-slate max-w-none [overflow-wrap:break-word] [&_table]:[overflow-wrap:normal]">
              <Content />
            </article>
            <section className="mt-12 py-7 border-t border-[var(--border)]">
              <h2 className="text-2xl font-serif mb-3">Keep reading</h2>
              {related.map(p => (
                <Link key={p.slug} href={"/blog/" + p.slug} className="flex justify-between items-center gap-4 py-3 hover:text-[var(--accent)]">
                  {p.title} <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
                </Link>
              ))}
              <Link href="/blog" className="inline-block mt-3 text-[var(--accent)] hover:underline">Browse all articles</Link>
            </section>
          </div>
          <TableOfContentsDesktop />
        </div>
      </div>
    </>
  );
}
