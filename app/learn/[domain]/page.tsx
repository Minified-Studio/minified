import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Meter } from "@/components/ui/meter";
import { PageHeader } from "@/components/ui/page-header";
import { StatusChip } from "@/components/learn/status-chip";
import { domainProgress, domainTopics, domains, getDomain } from "@/lib/curriculum";

export function generateStaticParams() {
  return domains.map(({ slug }) => ({ domain: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/learn/[domain]">): Promise<Metadata> {
  const domain = getDomain((await params).domain);
  return domain ? { title: domain.name, description: domain.summary } : {};
}

export default async function DomainPage({ params }: PageProps<"/learn/[domain]">) {
  const domain = getDomain((await params).domain);
  if (!domain) notFound();

  const progress = domainProgress(domain);
  const numbers = new Map(domainTopics(domain).map((e) => [e.topic.slug, e.number]));

  return (
    <>
      <PageHeader label="learn" title={domain.name}>
        {domain.summary}
      </PageHeader>
      <div className="-mt-8 mb-10">
        <p className="font-mono text-sm text-slate">
          {progress.total} topics in {domain.modules.length} modules · {progress.published} lessons
          ready · {progress.drafting} in progress
        </p>
        <Meter ready={progress.published} drafting={progress.drafting} total={progress.total} />
      </div>
      <nav aria-label="Modules" className="mb-10 flex flex-wrap gap-2">
        {domain.modules.map((module, mi) => (
          <a
            key={module.name}
            href={`#module-${mi + 1}`}
            className="border border-graphite bg-carbon px-3 py-1 font-mono text-xs text-slate transition-colors hover:border-lime hover:text-lime"
          >
            {module.name}
          </a>
        ))}
      </nav>

      <ol className="space-y-12 pb-16">
        {domain.modules.map((module, mi) => (
          <li key={module.name} id={`module-${mi + 1}`} className="mn-reveal">
            <Label>{`module ${mi + 1}`}</Label>
            <h2 className="mt-2 text-2xl">{module.name}</h2>
            <p className="mt-1 text-slate">{module.summary}</p>
            <Meter
              ready={module.topics.filter((t) => t.status === "published").length}
              drafting={
                module.topics.filter((t) => t.status === "drafting" || t.status === "reviewed").length
              }
              total={module.topics.length}
            />
            <ol className="mt-5 divide-y divide-graphite border border-graphite bg-carbon">
              {module.topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={`/learn/${domain.slug}/${topic.slug}`}
                    className="group flex items-start gap-4 border-l-2 border-transparent p-4 transition-colors hover:border-lime hover:bg-graphite/40"
                  >
                    <span className="w-7 shrink-0 pt-0.5 text-right font-mono text-sm text-slate">
                      {numbers.get(topic.slug)}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display font-bold group-hover:text-lime">{topic.title}</span>
                      <span className="block text-sm text-slate">{topic.summary}</span>
                    </span>
                    <StatusChip status={topic.status} />
                  </Link>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </>
  );
}
