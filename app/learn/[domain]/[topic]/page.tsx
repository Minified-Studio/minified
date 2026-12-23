import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BraceBuddy } from "@/components/brand/brace-buddy";
import { Toc } from "@/components/learn/toc";
import { VideoSlot } from "@/components/learn/video-slot";
import { StatusChip } from "@/components/learn/status-chip";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";
import type { ComponentType } from "react";
import { domainTopics, domains, getTopic, topicRef } from "@/lib/curriculum";
import { keywordHref, keywordsForTopic } from "@/lib/keywords";

export function generateStaticParams() {
  return domains.flatMap((d) =>
    domainTopics(d).map(({ topic }) => ({ domain: d.slug, topic: topic.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/learn/[domain]/[topic]">): Promise<Metadata> {
  const { domain, topic } = await params;
  const found = getTopic(domain, topic);
  return found
    ? { title: found.topic.title, description: found.topic.summary }
    : {};
}

/** A lesson file exists for the topic. Drafts only show in dev mode; the live site shows published lessons. */
async function loadLesson(domain: string, topic: string, published: boolean) {
  if (!published && process.env.NODE_ENV === "production") return null;
  try {
    const mod = await import(`@/content/lessons/${domain}/${topic}.mdx`);
    return mod.default as ComponentType;
  } catch {
    return null;
  }
}

export default async function TopicPage({
  params,
}: PageProps<"/learn/[domain]/[topic]">) {
  const { domain: domainSlug, topic: topicSlug } = await params;
  const found = getTopic(domainSlug, topicSlug);
  if (!found) notFound();

  const { domain, topic, module, number, previous, next } = found;
  const Lesson = await loadLesson(
    domain.slug,
    topic.slug,
    topic.status === "published",
  );
  const needs = topic.needs.map(topicRef).filter((n) => n !== undefined);
  const terms = keywordsForTopic(`${domain.slug}/${topic.slug}`);

  return (
    <>
      <div aria-hidden className="mn-progress fixed inset-x-0 top-0 z-50 h-1 bg-lime" />
      <p className="pt-10 font-mono text-sm">
        <Link href="/learn" className="text-slate hover:text-paper">
          Learn
        </Link>
        <span className="text-graphite"> / </span>
        <Link
          href={`/learn/${domain.slug}`}
          className="text-slate hover:text-paper"
        >
          {domain.name}
        </Link>
      </p>
      <PageHeader
        label={`${module.name} · topic ${number}`}
        title={topic.title}
      >
        {topic.summary}
      </PageHeader>
      <div className="mn-rise -mt-8 mb-10">
        <StatusChip status={topic.status} />
      </div>

      {(previous || needs.length > 0) && (
        <section className="mn-rise mb-8 border border-graphite bg-carbon p-5 lg:mr-[14.5rem]">
          <Label>know this first</Label>
          <ul className="mt-3 space-y-1">
            {previous && (
              <li>
                <Link
                  href={`/learn/${domain.slug}/${previous.slug}`}
                  className="text-ice underline underline-offset-4"
                >
                  {previous.title}
                </Link>
                <span className="text-slate"> (the topic before this one)</span>
              </li>
            )}
            {needs.map(({ domain: d, topic: t }) => (
              <li key={`${d.slug}/${t.slug}`}>
                <Link
                  href={`/learn/${d.slug}/${t.slug}`}
                  className="text-ice underline underline-offset-4"
                >
                  {t.title}
                </Link>
                <span className="text-slate"> ({d.name})</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {Lesson ? (
        <div data-lesson className="lg:grid lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-10">
        <article className="mn-lesson min-w-0">
          <VideoSlot video={topic.video} title={topic.title} />
          {topic.status !== "published" && (
            <p className="mb-6 border border-ice p-3 font-mono text-sm text-ice">
              Draft preview. This lesson is not reviewed and is not on the live
              site.
            </p>
          )}
          <Lesson />
        </article>
        <Toc />
        </div>
      ) : (
        <section className="border border-graphite bg-carbon p-10 text-center">
          <BraceBuddy expression="deadpan" className="mx-auto h-20 w-auto" />
          <h2 className="mt-6 text-2xl">
            {topic.status === "drafting" || topic.status === "reviewed"
              ? "This lesson is being written."
              : "This lesson is not written yet."}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate">
            Each lesson will have a short text explanation, a video, and
            questions to check you understood. Until then, use the order above
            to see what comes next.
          </p>
        </section>
      )}

      {terms.length > 0 && (
        <section className="mt-10 max-w-3xl">
          <Label>key terms</Label>
          <ul className="mt-3 flex flex-wrap gap-2">
            {terms.map((k) => (
              <li key={k.slug}>
                <Link
                  href={keywordHref(k.slug)}
                  title={k.short}
                  className="block border border-graphite px-3 py-1 font-mono text-sm text-ice hover:border-ice"
                >
                  {k.term}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav
        aria-label="Lesson order"
        className="my-10 grid gap-4 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`/learn/${domain.slug}/${previous.slug}`}
            className="mn-card border border-graphite bg-carbon p-4"
          >
            <span className="block font-mono text-xs text-slate">Previous</span>
            <span className="font-display font-bold">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/learn/${domain.slug}/${next.slug}`}
            className="mn-card border border-graphite bg-carbon p-4 text-right"
          >
            <span className="block font-mono text-xs text-slate">Next</span>
            <span className="font-display font-bold">{next.title}</span>
          </Link>
        )}
      </nav>
    </>
  );
}
