import Link from "next/link";
import { BraceBuddy } from "@/components/brand/brace-buddy";
import { EpisodeList } from "@/components/ui/episode-list";
import { PostList } from "@/components/posts/post-list";
import { Label } from "@/components/ui/label";
import { SeriesCard } from "@/components/ui/series-card";
import { Squeeze } from "@/components/ui/squeeze";
import { episodes } from "@/lib/episodes";
import { posts } from "@/lib/posts";
import { series } from "@/lib/series";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-10 py-20 md:grid-cols-[3fr_2fr]">
        <div className="mn-stagger">
          <Label>ai, software, security</Label>
          <h1 className="mt-4 text-5xl sm:text-7xl">{site.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate">{site.mission}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-sm">
            <Link href="/series" className="bg-lime px-5 py-3 font-bold text-ink">
              Browse the series
            </Link>
            <Link href="/about" className="text-ice hover:underline">
              What is Minified?
            </Link>
          </div>
        </div>
        <BraceBuddy live className="mx-auto w-48 md:w-full md:max-w-xs" title="Brace Buddy, the Minified mascot" />
      </section>

      {episodes.length > 0 && (
        <section className="py-12">
          <Label>latest</Label>
          <h2 className="mt-3 mb-8 text-3xl">Recently minified.</h2>
          <EpisodeList episodes={episodes.slice(0, 3)} />
        </section>
      )}

      {posts.length > 0 && (
        <section className="py-12">
          <Label>writing</Label>
          <h2 className="mt-3 mb-8 text-3xl">From the text editor.</h2>
          <PostList posts={posts.slice(0, 3)} />
        </section>
      )}

      <section className="py-12">
        <Label>the squeeze</Label>
        <h2 className="mt-3 mb-8 text-3xl">Same information. Less of your evening.</h2>
        {/* Illustrative figures from the playbook, not a published episode. */}
        <Squeeze source="example keynote" sourceSeconds={8040} minifiedSeconds={330} />
      </section>

      <section className="py-12">
        <Label>series</Label>
        <h2 className="mt-3 mb-8 text-3xl">Four series, one rhythm.</h2>
        <ul className="mn-reveal grid gap-4 sm:grid-cols-2">
          {series.map((item) => (
            <li key={item.slug}>
              <SeriesCard series={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
