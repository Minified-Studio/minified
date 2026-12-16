import type { Metadata } from "next";
import { PostIndex } from "@/components/posts/post-index";
import { sections } from "@/lib/posts";

export const metadata: Metadata = {
  title: sections.research.title,
  description: sections.research.description,
};

export default function ResearchPage() {
  return <PostIndex section="research" />;
}
