import type { Metadata } from "next";
import Link from "next/link";
import { Meter } from "@/components/ui/meter";
import { PageHeader } from "@/components/ui/page-header";
import { domainProgress, domainTopics, domains } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "A study path through computer science, software engineering, networking, AI and cybersecurity.",
};

export default function LearnPage() {
  const first = domainTopics(domains[0])[0];
  return (
    <>
      <PageHeader label="learn" title="Computer science, in order.">
        Five areas, each a path from the basics up. Pick one, work top to bottom, and every topic
        tells you what to know first. Lessons are added as they are written, so some topics are
        still marked planned.
      </PageHeader>

      <ul className="mn-stagger grid gap-4 sm:grid-cols-2">
        {domains.map((domain) => {
          const progress = domainProgress(domain);
          return (
            <li key={domain.slug}>
              <Link
                href={`/learn/${domain.slug}`}
                className="mn-card flex h-full flex-col border border-graphite bg-carbon p-6"
              >
                <h2 className="text-2xl">{domain.name}</h2>
                <p className="mt-2 text-slate">{domain.summary}</p>
                <p className="mt-4 flex-1 text-sm text-paper">{domain.startWith}</p>
                <p className="mt-5 font-mono text-xs text-slate">
                  {domain.modules.length} modules · {progress.total} topics · {progress.published}{" "}
                  lessons ready
                </p>
                <Meter
                  ready={progress.published}
                  drafting={progress.drafting}
                  total={progress.total}
                />
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="mt-12 border border-graphite bg-carbon p-6">
        <h2 className="text-xl">Not sure where to start?</h2>
        <p className="mt-2 text-slate">
          Begin with{" "}
          <Link
            href={`/learn/${domains[0].slug}/${first.topic.slug}`}
            className="text-ice underline underline-offset-4"
          >
            {first.topic.title}
          </Link>
          . It assumes nothing, and the rest of the computer science path builds on it.
        </p>
      </section>
    </>
  );
}
