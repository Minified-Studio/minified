import type { Expression } from "@/components/brand/brace-buddy";

export type Series = {
  slug: "release-notes" | "dry-run" | "postmortem" | "readme";
  code: "RN" | "DR" | "PM" | "RM";
  name: string;
  summary: string;
  format: string;
  expression: Expression;
};

export const series: Series[] = [
  {
    slug: "release-notes",
    code: "RN",
    name: "Release Notes",
    summary:
      "Tech and AI news, minified. What changed, what didn't, what the claim leaves out.",
    format: "5 to 6 minute videos and news Shorts",
    expression: "skeptical",
  },
  {
    slug: "dry-run",
    code: "DR",
    name: "Dry Run",
    summary:
      "We test a tool, model or automation so you don't have to. Honest results, including setup time.",
    format: "Long videos with a timesheet and a verdict score",
    expression: "done",
  },
  {
    slug: "postmortem",
    code: "PM",
    name: "Postmortem",
    summary:
      "Security incidents explained calmly: what happened, who is affected, what to do.",
    format: "Short or long, always ending in three actions",
    expression: "panic",
  },
  {
    slug: "readme",
    code: "RM",
    name: "README",
    summary:
      "Concept explainers for beginners: what an API is, how models are trained, why updates matter.",
    format: "Short or mid-length, jargon translated once",
    expression: "deadpan",
  },
];

export function getSeries(slug: string) {
  return series.find((item) => item.slug === slug);
}
