import Link from "next/link";
import { BraceBuddy } from "@/components/brand/brace-buddy";
import type { Series } from "@/lib/series";

export function SeriesCard({ series }: { series: Series }) {
  return (
    <Link
      href={`/series/${series.slug}`}
      className="flex h-full flex-col border border-graphite bg-carbon p-6 hover:border-slate"
    >
      <BraceBuddy expression={series.expression} className="h-12 w-auto self-start" />
      <h3 className="mt-5 text-2xl">{series.name}</h3>
      <p className="mt-2 flex-1 text-slate">{series.summary}</p>
      <p className="mt-5 font-mono text-xs text-slate">{series.format}</p>
    </Link>
  );
}
