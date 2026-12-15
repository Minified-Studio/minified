import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BraceBuddy } from "@/components/brand/brace-buddy";
import { EpisodeList } from "@/components/ui/episode-list";
import { PageHeader } from "@/components/ui/page-header";
import { episodes } from "@/lib/episodes";
import { getSeries, series } from "@/lib/series";

export function generateStaticParams() {
  return series.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/series/[slug]">): Promise<Metadata> {
  const item = getSeries((await params).slug);
  return item ? { title: item.name, description: item.summary } : {};
}

export default async function SeriesDetailPage({ params }: PageProps<"/series/[slug]">) {
  const item = getSeries((await params).slug);
  if (!item) notFound();

  const list = episodes.filter((episode) => episode.series === item.slug);

  return (
    <>
      <PageHeader label={`series ${item.code}`} title={item.name}>
        {item.summary}
      </PageHeader>
      {list.length > 0 ? (
        <EpisodeList episodes={list} />
      ) : (
        <section className="border border-graphite bg-carbon p-10 text-center">
          <BraceBuddy expression={item.expression} className="mx-auto h-20 w-auto" />
          <h2 className="mt-6 text-2xl">No episodes here yet.</h2>
          <p className="mt-2 text-slate">The list is, for now, extremely minified.</p>
        </section>
      )}
    </>
  );
}
