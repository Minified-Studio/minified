import Link from "next/link";
import { formatDate } from "@/lib/format";
import { sections, type Post } from "@/lib/posts";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="border-t border-graphite">
      {posts.map(({ section, slug, title, date, summary }) => (
        <li key={`${section}/${slug}`} className="border-b border-graphite">
          <Link href={`/${section}/${slug}`} className="group block py-6 transition-[padding] hover:pl-3">
            <p className="font-mono text-xs text-slate">
              {sections[section].title} {"//"} {formatDate(date)}
            </p>
            <h3 className="mt-2 text-xl group-hover:text-lime">{title}</h3>
            <p className="mt-1 text-slate">{summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
