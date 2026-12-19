import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Label } from "@/components/ui/label";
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
      <p className="-mt-8 mb-10 font-mono text-sm text-slate">
        {progress.total} topics in {domain.modules.length} modules · {progress.published} lessons
        ready · {progress.drafting} in progress
      </p>

      <ol className="space-y-12 pb-16">
        {domain.modules.map((module, mi) => (
          <li key={module.name}>
            <Label>{`module ${mi + 1}`}</Label>
            <h2 className="mt-2 text-2xl">{module.name}</h2>
            <p className="mt-1 text-slate">{module.summary}</p>
            <ol className="mt-5 divide-y divide-graphite border border-graphite bg-carbon">
              {module.topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={`/learn/${domain.slug}/${topic.slug}`}
                    className="flex items-start gap-4 p-4 hover:bg-graphite/40"
                  >
                    <span className="w-7 shrink-0 pt-0.5 text-right font-mono text-sm text-slate">
                      {numbers.get(topic.slug)}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display font-bold">{topic.title}</span>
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
