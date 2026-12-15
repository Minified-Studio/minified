import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.mission,
};

const words = [
  { name: "Dry", text: "Humor through understatement and flat delivery. Never shouty, never forced." },
  { name: "Lean", text: "Every second earns its place. Cut the preamble, keep the payload." },
  { name: "Honest", text: "Fine print on screen, sources shown, corrections pinned. The joke is on the hype, not on you." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader label="about" title="The same information, no filler.">
        Minified is a deadpan tech channel for students and curious builders who want to keep
        up with AI, software and security without sitting through 40 minutes of hype.
      </PageHeader>

      <ul className="grid gap-4 sm:grid-cols-3">
        {words.map(({ name, text }) => (
          <li key={name} className="border border-graphite bg-carbon p-6">
            <h2 className="text-2xl">{name}</h2>
            <p className="mt-2 text-slate">{text}</p>
          </li>
        ))}
      </ul>

      <section className="mt-16 max-w-2xl">
        <h2 className="text-3xl">How we handle facts</h2>
        <p className="mt-4 text-slate">
          Every news item starts at the primary source: the announcement, paper, advisory or
          changelog. It is shown on screen and labelled confirmed, reported or rumor. When we
          get something wrong, the correction is pinned.
        </p>
      </section>
    </>
  );
}
