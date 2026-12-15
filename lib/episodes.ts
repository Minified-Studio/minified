import type { Series } from "./series";

export type SourceStatus = "confirmed" | "reported" | "rumor";

export type Episode = {
  /** Used in the URL: /episodes/<slug> */
  slug: string;
  series: Series["slug"];
  /** Channel-wide episode number, the 14 in E014. */
  number: number;
  /** 60 characters or fewer. */
  title: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  summary: string;
  durationSeconds: number;
  /** What was compressed. Shows the Squeeze when set. */
  original?: { name: string; seconds: number };
  /** The video in three lines. */
  tldr: string[];
  sources: { label: string; url: string; status: SourceStatus }[];
  corrections?: { text: string; foundBy?: string }[];
  /** The part after `v=` in the YouTube URL. */
  youtubeId?: string;
};

/**
 * Add published episodes here, in any order. Example:
 *
 * {
 *   slug: "model-launch",
 *   series: "release-notes",
 *   number: 14,
 *   title: "What the lab announced, minus the adjectives",
 *   date: "2027-01-06",
 *   summary: "One or two sentences.",
 *   durationSeconds: 330,
 *   original: { name: "keynote", seconds: 8040 },
 *   tldr: ["First line.", "Second line.", "Third line."],
 *   sources: [{ label: "Announcement", url: "https://…", status: "confirmed" }],
 *   youtubeId: "…",
 * }
 */
const published: Episode[] = [];

/* A bad entry stops the build instead of reaching the site. */
const slugs = new Set<string>();
for (const { slug, title, sources } of published) {
  if (slugs.has(slug)) throw new Error(`Duplicate episode slug: ${slug}`);
  if (title.length > 60) throw new Error(`Episode title over 60 characters: ${slug}`);
  if (sources.length === 0) throw new Error(`Episode has no sources: ${slug}`);
  slugs.add(slug);
}

/** Newest first. */
export const episodes = [...published].sort(
  (a, b) => b.date.localeCompare(a.date) || b.number - a.number,
);

export function getEpisode(slug: string) {
  return episodes.find((episode) => episode.slug === slug);
}
