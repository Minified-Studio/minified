type Video = { youtubeId?: string; shorts?: string[] };

const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;

/** The top of a lesson: the long video when it exists, then the Shorts. Without a video it says so, in one quiet line. */
export function VideoSlot({ video, title }: { video?: Video; title: string }) {
  if (!video?.youtubeId && !video?.shorts?.length) {
    return (
      <p className="mb-8 border border-graphite bg-carbon px-4 py-3 font-mono text-xs text-slate">
        Video: not published yet. The pictures below carry the lesson meanwhile.
      </p>
    );
  }
  return (
    <section className="mb-10 space-y-4">
      {video.youtubeId && (
        <iframe
          src={embed(video.youtubeId)}
          title={title}
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
          className="aspect-video w-full border border-graphite"
        />
      )}
      {video.shorts && video.shorts.length > 0 && (
        <div>
          <p className="mb-2 font-mono text-xs text-slate">Shorts</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {video.shorts.map((id, i) => (
              <iframe
                key={id}
                src={embed(id)}
                title={`${title}, short ${i + 1}`}
                allow="encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                loading="lazy"
                className="aspect-[9/16] w-full border border-graphite"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
