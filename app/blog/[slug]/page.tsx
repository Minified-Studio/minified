import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/posts/post-article";
import { getPost, postParams } from "@/lib/posts";

export function generateStaticParams() {
  return postParams("blog");
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost("blog", (await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost("blog", (await params).slug);
  if (!post) notFound();

  return <PostArticle post={post} />;
}
