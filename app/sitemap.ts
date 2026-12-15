import type { MetadataRoute } from "next";
import { episodes } from "@/lib/episodes";
import { series } from "@/lib/series";
import { navigation, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map(({ href }) => href),
    ...series.map(({ slug }) => `/series/${slug}`),
    ...episodes.map(({ slug }) => `/episodes/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
