import type { MetadataRoute } from "next";
import { domainTopics, domains } from "@/lib/curriculum";
import { episodes } from "@/lib/episodes";
import { isVisible, keywordHref, keywords } from "@/lib/keywords";
import { posts } from "@/lib/posts";
import { series } from "@/lib/series";
import { navigation, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map(({ href }) => href),
    ...domains.map(({ slug }) => `/learn/${slug}`),
    ...domains.flatMap((d) => domainTopics(d).map(({ topic }) => `/learn/${d.slug}/${topic.slug}`)),
    "/learn/glossary",
    ...keywords.filter(isVisible).map(({ slug }) => keywordHref(slug)),
    ...series.map(({ slug }) => `/series/${slug}`),
    ...episodes.map(({ slug }) => `/episodes/${slug}`),
    ...posts.map(({ section, slug }) => `/${section}/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
