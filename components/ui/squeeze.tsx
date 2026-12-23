import { formatDuration } from "@/lib/format";

/** "The Squeeze" (playbook §05): a source length shrinking to ours. */
export function Squeeze({
  source,
  sourceSeconds,
  minifiedSeconds,
}: {
  source: string;
  sourceSeconds: number;
  minifiedSeconds: number;
}) {
  const ratio = (sourceSeconds / minifiedSeconds).toFixed(1);
  const width = `${(minifiedSeconds / sourceSeconds) * 100}%`;

  return (
    <figure className="mn-reveal border border-graphite bg-carbon p-6 font-mono text-sm">
      <p>
        <span className="text-slate">SOURCE</span> {source}, {formatDuration(sourceSeconds)}
      </p>
      <div className="mn-grow mt-2 h-2 bg-graphite" />
      <p className="mt-4">
        <span className="text-slate">MINIFIED</span> this video,{" "}
        {formatDuration(minifiedSeconds)}
      </p>
      <div className="mn-grow mt-2 h-2 bg-lime" style={{ width, animationDelay: "0.9s" }} />
      <figcaption className="mt-6">
        compression ratio: {ratio} : 1
        <span className="ml-4 font-aside text-lg italic text-ice">lossy where noted</span>
      </figcaption>
    </figure>
  );
}
