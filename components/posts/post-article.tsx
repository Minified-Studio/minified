import { PageHeader } from "@/components/ui/page-header";
import { formatDate } from "@/lib/format";
import { sections, type Post } from "@/lib/posts";

export function PostArticle({ post }: { post: Post }) {
  const { section, title, date, summary, links, Body } = post;

  return (
    <article className="max-w-2xl">
      <PageHeader label={sections[section].title} title={title}>
        {summary}
      </PageHeader>
      <p className="-mt-8 flex flex-wrap gap-4 font-mono text-sm text-slate">
        {formatDate(date)}
        {links?.map(({ label, url }) => (
          <a key={url} href={url} className="text-ice hover:underline">
            {label}
          </a>
        ))}
      </p>
      <div className="mt-10">
        <Body />
      </div>
    </article>
  );
}
