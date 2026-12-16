import { BraceBuddy } from "@/components/brand/brace-buddy";
import { PageHeader } from "@/components/ui/page-header";
import { getPosts, sections, type Section } from "@/lib/posts";
import { PostList } from "./post-list";

export function PostIndex({ section }: { section: Section }) {
  const { title, headline, description, empty } = sections[section];
  const list = getPosts(section);

  return (
    <>
      <PageHeader label={title} title={headline}>
        {description}
      </PageHeader>
      {list.length > 0 ? (
        <PostList posts={list} />
      ) : (
        <div className="border border-graphite bg-carbon p-10 text-center">
          <BraceBuddy expression="deadpan" className="mx-auto h-20 w-auto" />
          <h2 className="mt-6 text-2xl">{empty}</h2>
        </div>
      )}
    </>
  );
}
