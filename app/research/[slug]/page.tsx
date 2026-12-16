import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/posts/post-article";
import { getPost, postParams } from "@/lib/posts";

export function generateStaticParams() {
  return postParams("research");
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const post = getPost("research", (await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function ResearchPostPage({ params }: PageProps<"/research/[slug]">) {
  const post = getPost("research", (await params).slug);
  if (!post) notFound();

  return <PostArticle post={post} />;
}
