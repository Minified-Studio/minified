import type { Metadata } from "next";
import { PostIndex } from "@/components/posts/post-index";
import { sections } from "@/lib/posts";

export const metadata: Metadata = {
  title: sections.blog.title,
  description: sections.blog.description,
};

export default function BlogPage() {
  return <PostIndex section="blog" />;
}
