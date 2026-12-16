import type { MDXContent } from "mdx/types";
import HowAnEpisodeIsMade from "@/content/how-an-episode-is-made.mdx";
import SourceLabels from "@/content/source-labels.mdx";
import WhyMinified from "@/content/why-minified.mdx";

export const sections = {
  blog: {
    title: "Blog",
    headline: "Longer thoughts, still minified.",
    description: "Writing from Minified on AI, software and security.",
    empty: "No posts yet.",
  },
  research: {
    title: "Research",
    headline: "We read the fine print.",
    description: "Research from Minified, with sources.",
    empty: "No research published yet.",
  },
  projects: {
    title: "Projects",
    headline: "Things we built.",
    description: "Software and experiments from Minified.",
    empty: "No projects listed yet.",
  },
} as const;

export type Section = keyof typeof sections;

export type Post = {
  section: Section;
  /** Used in the URL: /<section>/<slug> */
  slug: string;
  title: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  summary: string;
  /** The imported MDX file. */
  Body: MDXContent;
  /** Repository, demo, paper and so on. */
  links?: { label: string; url: string }[];
};

/**
 * Add published work here, in any order. Example:
 *
 * import HelloWorld from "@/content/hello-world.mdx";
 *
 * {
 *   section: "blog",
 *   slug: "hello-world",
 *   title: "Hello, world",
 *   date: "2027-01-06",
 *   summary: "One or two sentences.",
 *   Body: HelloWorld,
 * }
 */
const published: Post[] = [
  {
    section: "blog",
    slug: "why-minified",
    title: "Why we're called Minified",
    date: "2026-12-16",
    summary: "Same code, fewer characters. The name is the strategy.",
    Body: WhyMinified,
  },
  {
    section: "blog",
    slug: "how-an-episode-is-made",
    title: "How an episode gets made",
    date: "2026-12-15",
    summary: "From primary source to published video, with the checking left in.",
    Body: HowAnEpisodeIsMade,
  },
  {
    section: "research",
    slug: "source-labels",
    title: "Confirmed, reported, rumor",
    date: "2026-12-16",
    summary: "How we describe what we know about a claim, and why every episode carries a label.",
    Body: SourceLabels,
  },
];

const paths = new Set<string>();
for (const { section, slug } of published) {
  const path = `${section}/${slug}`;
  if (paths.has(path)) throw new Error(`Duplicate post: ${path}`);
  paths.add(path);
}

/** Newest first. */
export const posts = [...published].sort((a, b) => b.date.localeCompare(a.date));

export function getPosts(section: Section) {
  return posts.filter((post) => post.section === section);
}

export function getPost(section: Section, slug: string) {
  return posts.find((post) => post.section === section && post.slug === slug);
}

/* Cache Components rejects an empty list, so use a placeholder that 404s. */
export function postParams(section: Section) {
  const list = getPosts(section).map(({ slug }) => ({ slug }));
  return list.length > 0 ? list : [{ slug: "__none__" }];
}
