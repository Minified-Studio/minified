import type { Metadata } from "next";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";
import { topicRef } from "@/lib/curriculum";
import { isVisible, keywordHref, keywords } from "@/lib/keywords";

export const metadata: Metadata = {
  title: "Glossary",
  description: "The keywords behind compilers and operating systems, each with its own page and a link to the lesson that teaches it.",
};

export default function GlossaryPage() {
  const sorted = [...keywords.filter(isVisible)].sort((a, b) => a.term.localeCompare(b.term));
  const letters = [...new Set(sorted.map((k) => k.term[0].toUpperCase()))];

  return (
    <>
      <PageHeader label="learn" title="Glossary">
        Every keyword has its own short page. Each one points to the lesson that teaches it.
      </PageHeader>
      <p className="-mt-8 mb-10 font-mono text-sm text-slate">{sorted.length} terms</p>

      <div className="space-y-10 pb-16">
        {letters.map((letter) => (
          <section key={letter}>
            <Label>{letter}</Label>
            <ul className="mt-3 divide-y divide-graphite border border-graphite bg-carbon">
              {sorted
                .filter((k) => k.term[0].toUpperCase() === letter)
                .map((k) => (
                  <li key={k.slug}>
                    <Link href={keywordHref(k.slug)} className="block p-4 hover:bg-graphite/40">
                      <span className="block font-display font-bold">{k.term}</span>
                      <span className="block text-sm text-slate">{k.short}</span>
                      <span className="mt-1 block font-mono text-xs text-slate">{topicRef(k.topic)?.topic.title}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
