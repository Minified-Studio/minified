import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/posts/post-article";
import { getPost, postParams } from "@/lib/posts";

export function generateStaticParams() {
  return postParams("projects");
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const post = getPost("projects", (await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function ProjectsPostPage({ params }: PageProps<"/projects/[slug]">) {
  const post = getPost("projects", (await params).slug);
  if (!post) notFound();

  return <PostArticle post={post} />;
}
