import Link from "next/link";
import type { Episode } from "@/lib/episodes";
import { formatDate, formatDuration } from "@/lib/format";
import { getSeries } from "@/lib/series";

export function EpisodeList({ episodes }: { episodes: Episode[] }) {
  return (
    <ul className="border-t border-graphite">
      {episodes.map((episode) => (
        <li key={episode.slug} className="border-b border-graphite">
          <Link href={`/episodes/${episode.slug}`} className="group block py-6 transition-[padding] hover:pl-3">
            <p className="font-mono text-xs text-slate">
              {getSeries(episode.series)?.name} {"//"} {formatDate(episode.date)} {"//"}{" "}
              {formatDuration(episode.durationSeconds)}
            </p>
            <h3 className="mt-2 text-xl group-hover:text-lime">{episode.title}</h3>
            <p className="mt-1 text-slate">{episode.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
