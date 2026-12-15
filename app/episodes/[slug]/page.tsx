import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Squeeze } from "@/components/ui/squeeze";
import { episodes, getEpisode } from "@/lib/episodes";
import { formatDate, formatDuration } from "@/lib/format";
import { getSeries } from "@/lib/series";

/* Cache Components rejects an empty list, so use a placeholder that 404s. */
export function generateStaticParams() {
  return episodes.length > 0 ? episodes.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/episodes/[slug]">): Promise<Metadata> {
  const episode = getEpisode((await params).slug);
  return episode ? { title: episode.title, description: episode.summary } : {};
}

export default async function EpisodePage({ params }: PageProps<"/episodes/[slug]">) {
  const episode = getEpisode((await params).slug);
  if (!episode) notFound();

  const series = getSeries(episode.series)!;
  const code = `E${String(episode.number).padStart(3, "0")}`;

  return (
    <article className="max-w-3xl">
      <PageHeader label={`${series.name} ${code}`} title={episode.title}>
        {episode.summary}
      </PageHeader>

      <p className="-mt-8 mb-10 font-mono text-sm text-slate">
        {formatDate(episode.date)} {"//"} {formatDuration(episode.durationSeconds)} {"//"}{" "}
        <Link href={`/series/${series.slug}`} className="text-ice hover:underline">
          More {series.name}
        </Link>
      </p>

      {episode.youtubeId && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}`}
          title={episode.title}
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
          className="mb-10 aspect-video w-full border border-graphite"
        />
      )}

      {episode.original && (
        <Squeeze
          source={episode.original.name}
          sourceSeconds={episode.original.seconds}
          minifiedSeconds={episode.durationSeconds}
        />
      )}

      <section className="mt-12">
        <h2 className="text-2xl">TL;DR</h2>
        <ul className="mt-4 space-y-2 font-mono text-sm">
          {episode.tldr.map((line) => (
            <li key={line}>
              <span className="text-slate">{"// "}</span>
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl">Sources</h2>
        <ul className="mt-4 space-y-3">
          {episode.sources.map(({ label, url, status }) => (
            <li key={url} className="flex flex-wrap items-baseline gap-3">
              <span className="border border-graphite px-2 py-0.5 font-mono text-xs text-slate">
                {status}
              </span>
              <a href={url} className="text-ice hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {episode.corrections && episode.corrections.length > 0 && (
        <section className="mt-12 border border-graphite bg-carbon p-6">
          <h2 className="text-2xl">Corrections</h2>
          <ul className="mt-4 space-y-3">
            {episode.corrections.map(({ text, foundBy }) => (
              <li key={text}>
                {text}
                {foundBy && <span className="text-slate"> Found by {foundBy}.</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
