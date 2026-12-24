import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";
import { topicRef } from "@/lib/curriculum";
import { getKeyword, isVisible, keywordHref, keywords, type Keyword } from "@/lib/keywords";

export function generateStaticParams() {
  const visible = keywords.filter(isVisible).map(({ slug }) => ({ term: slug }));
  // Cache Components needs at least one param. With no published keyword, this one renders "not found".
  return visible.length > 0 ? visible : [{ term: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/learn/glossary/[term]">): Promise<Metadata> {
  const keyword = getKeyword((await params).term);
  return keyword && isVisible(keyword) ? { title: keyword.term, description: keyword.short } : {};
}

export default async function KeywordPage({ params }: PageProps<"/learn/glossary/[term]">) {
  const keyword = getKeyword((await params).term);
  if (!keyword || !isVisible(keyword)) notFound();

  const lesson = topicRef(keyword.topic);
  const related = (keyword.also ?? []).map(getKeyword).filter((k): k is Keyword => k !== undefined && isVisible(k));
  const siblings = keywords.filter((k) => k.topic === keyword.topic && k.slug !== keyword.slug && isVisible(k));

  return (
    <>
      <p className="pt-10 font-mono text-sm">
        <Link href="/learn" className="text-slate hover:text-paper">
          Learn
        </Link>
        <span className="text-graphite"> / </span>
        <Link href="/learn/glossary" className="text-slate hover:text-paper">
          Glossary
        </Link>
      </p>
      <PageHeader label="keyword" title={keyword.term}>
        {keyword.short}
      </PageHeader>

      <article className="max-w-3xl">
        {keyword.body.map((paragraph) => (
          <p key={paragraph} className="mt-4 leading-7">
            {paragraph}
          </p>
        ))}
      </article>

      {lesson && (
        <section className="mt-10 border border-lime bg-carbon p-5">
          <Label>learn it properly</Label>
          <Link
            href={`/learn/${lesson.domain.slug}/${lesson.topic.slug}`}
            className="mt-3 block font-display text-xl font-bold hover:text-lime"
          >
            {lesson.topic.title}
          </Link>
          <p className="mt-1 text-sm text-slate">{lesson.topic.summary}</p>
        </section>
      )}

      {(related.length > 0 || siblings.length > 0) && (
        <div className="mt-8 grid gap-6 pb-16 sm:grid-cols-2">
          {related.length > 0 && (
            <section>
              <Label>related terms</Label>
              <ul className="mt-3 space-y-1">
                {related.map((k) => (
                  <li key={k.slug}>
                    <Link href={keywordHref(k.slug)} className="text-ice underline underline-offset-4">
                      {k.term}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {siblings.length > 0 && (
            <section>
              <Label>also in this lesson</Label>
              <ul className="mt-3 space-y-1">
                {siblings.map((k) => (
                  <li key={k.slug}>
                    <Link href={keywordHref(k.slug)} className="text-ice underline underline-offset-4">
                      {k.term}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </>
  );
}
