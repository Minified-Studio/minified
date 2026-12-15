import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { SeriesCard } from "@/components/ui/series-card";
import { series } from "@/lib/series";

export const metadata: Metadata = {
  title: "Series",
  description: "Release Notes, Dry Run, Postmortem and README.",
};

export default function SeriesPage() {
  return (
    <>
      <PageHeader label="series" title="Four series, one rhythm.">
        Two long videos and two Shorts a week.
      </PageHeader>
      <ul className="grid gap-4 sm:grid-cols-2">
        {series.map((item) => (
          <li key={item.slug}>
            <SeriesCard series={item} />
          </li>
        ))}
      </ul>
    </>
  );
}
