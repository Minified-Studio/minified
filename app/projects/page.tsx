import type { Metadata } from "next";
import { PostIndex } from "@/components/posts/post-index";
import { sections } from "@/lib/posts";

export const metadata: Metadata = {
  title: sections.projects.title,
  description: sections.projects.description,
};

export default function ProjectsPage() {
  return <PostIndex section="projects" />;
}
