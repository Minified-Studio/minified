import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Community",
  description: "Meet the Linters, the Minified community.",
};

const rituals = [
  { name: "Pinned corrections", text: "Sources and corrections on every long video, crediting the Linter who found the mistake.", when: "every long video" },
  { name: "Linter of the week", text: "A shout-out to the best correction, question or comment.", when: "weekly" },
  { name: "The Changelog", text: "What changed on the channel and what's next.", when: "weekly" },
  { name: "Vote the Dry Run", text: "A poll with three tools. The winner gets tested.", when: "every 2 weeks" },
];

export default function CommunityPage() {
  return (
    <>
      <PageHeader label="community" title="Meet the Linters.">
        A linter finds mistakes, and our audience will find ours. We consider this a feature.
      </PageHeader>
      <ul className="border-t border-graphite">
        {rituals.map(({ name, text, when }) => (
          <li key={name} className="grid gap-2 border-b border-graphite py-6 sm:grid-cols-[1fr_2fr_auto] sm:gap-6">
            <h2 className="text-xl">{name}</h2>
            <p className="text-slate">{text}</p>
            <p className="font-mono text-xs text-slate">{when}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
