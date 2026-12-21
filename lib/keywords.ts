import { topicRef, type TopicStatus } from "./curriculum";
import compilers from "@/content/keywords/compilers.json";
import operatingSystems from "@/content/keywords/operating-systems.json";
import cpu from "@/content/keywords/cpu.json";

/**
 * Keywords are the terms a lesson leans on: lexer, page table, system call. Each one has a short
 * page at /learn/glossary/<slug> that defines it and sends the reader on to the lesson that teaches it.
 * They live in content/keywords/*.json. In a lesson, write <Term k="slug">words</Term> to link one.
 * Like topics, a keyword is a draft until reviewed, and drafts only show in dev mode.
 * The build fails on a duplicate, an unknown topic or an unknown related term.
 */
export type Keyword = {
  slug: string;
  term: string;
  /** One sentence: what it is. Shown in the index and at the top of the page. */
  short: string;
  /** A few more sentences: how it works and why it matters. One string per paragraph. */
  body: string[];
  /** The lesson that teaches it, as "<domain>/<topic>". */
  topic: string;
  /** Related keyword slugs. */
  also?: string[];
  status?: TopicStatus;
};

export const keywords: Keyword[] = [...cpu.keywords, ...compilers.keywords, ...operatingSystems.keywords];

const bySlug = new Map<string, Keyword>();
for (const k of keywords) {
  if (bySlug.has(k.slug)) throw new Error(`Duplicate keyword: ${k.slug}`);
  bySlug.set(k.slug, k);
}
for (const k of keywords) {
  if (!topicRef(k.topic)) throw new Error(`Keyword ${k.slug} points at unknown topic ${k.topic}`);
  for (const other of k.also ?? []) {
    if (!bySlug.has(other)) throw new Error(`Keyword ${k.slug} lists unknown related term ${other}`);
  }
}

/** Drafts are for dev mode; the live site shows published keywords only. */
export function isVisible(k: Keyword) {
  return process.env.NODE_ENV !== "production" || k.status === "published";
}

export function getKeyword(slug: string) {
  return bySlug.get(slug);
}

export function keywordsForTopic(topic: string) {
  return keywords.filter((k) => k.topic === topic && isVisible(k));
}

export function keywordHref(slug: string) {
  return `/learn/glossary/${slug}`;
}
