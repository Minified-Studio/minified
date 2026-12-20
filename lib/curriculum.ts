import type { Series } from "./series";
import data from "@/content/curriculum.json";

/**
 * The learning map lives in content/curriculum.json. The order there IS the study
 * path: work top to bottom inside a domain. The Minified Studio tools read and
 * update the same file (status goes planned > drafting > reviewed > published).
 * `needs` lists prerequisites outside the normal order, as "<domain>/<topic>".
 * The build fails on a duplicate or a bad reference.
 */
export type TopicStatus = "planned" | "drafting" | "reviewed" | "published";

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  status: TopicStatus;
  /** Prerequisites outside the normal order, as "<domain>/<topic>". */
  needs: string[];
  /** The videos for this topic. Set with: python tools/learn.py video TOPIC --long ID --short ID ... Shown at the top of the lesson. */
  video?: { series?: Series["slug"]; youtubeId?: string; shorts?: string[] };
};

export type Module = { name: string; summary: string; topics: Topic[] };

export type Domain = {
  slug: string;
  name: string;
  summary: string;
  /** Who should start here. */
  startWith: string;
  modules: Module[];
};

export const domains: Domain[] = data.domains as Domain[];

/* A bad entry stops the build instead of reaching the site. */
const known = new Set<string>();
for (const d of domains) {
  for (const t of d.modules.flatMap((m) => m.topics)) {
    const key = `${d.slug}/${t.slug}`;
    if (known.has(key)) throw new Error(`Duplicate topic: ${key}`);
    known.add(key);
  }
}
const allowed = ["planned", "drafting", "reviewed", "published"];
for (const d of domains) {
  for (const t of d.modules.flatMap((m) => m.topics)) {
    if (!allowed.includes(t.status)) throw new Error(`Bad status on ${d.slug}/${t.slug}`);
  }
}
for (const d of domains) {
  for (const t of d.modules.flatMap((m) => m.topics)) {
    for (const need of t.needs) {
      if (!known.has(need)) throw new Error(`${d.slug}/${t.slug} needs unknown topic ${need}`);
    }
  }
}

export function getDomain(slug: string) {
  return domains.find((d) => d.slug === slug);
}

/** Every topic of a domain in study order, with its module and position. */
export function domainTopics(domain: Domain) {
  return domain.modules
    .flatMap((m) => m.topics.map((topic) => ({ topic, module: m })))
    .map((entry, i) => ({ ...entry, number: i + 1 }));
}

export function getTopic(domainSlug: string, topicSlug: string) {
  const domain = getDomain(domainSlug);
  if (!domain) return undefined;
  const list = domainTopics(domain);
  const index = list.findIndex((e) => e.topic.slug === topicSlug);
  if (index === -1) return undefined;
  return { domain, ...list[index], previous: list[index - 1]?.topic, next: list[index + 1]?.topic };
}

export function topicRef(ref: string) {
  const [d, t] = ref.split("/");
  const found = getTopic(d, t);
  return found && { domain: found.domain, topic: found.topic };
}

export function domainProgress(domain: Domain) {
  const list = domainTopics(domain);
  return {
    total: list.length,
    published: list.filter((e) => e.topic.status === "published").length,
    drafting: list.filter((e) => e.topic.status === "drafting" || e.topic.status === "reviewed").length,
  };
}

/** Reviewed lessons are finished but not yet released, so the public sees them as in progress. */
export const statusLabel: Record<TopicStatus, string> = {
  planned: "Planned",
  drafting: "In progress",
  reviewed: "In progress",
  published: "Lesson ready",
};
