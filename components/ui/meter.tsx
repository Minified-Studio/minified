/** A thin progress bar: lime = lessons ready, ice = being written, the rest still planned. */
export function Meter({ ready, drafting, total }: { ready: number; drafting: number; total: number }) {
  const width = (n: number) => `${(n / Math.max(total, 1)) * 100}%`;
  return (
    <div
      role="img"
      aria-label={`${ready} of ${total} ready, ${drafting} in progress`}
      className="mt-3 h-1.5 w-full max-w-md bg-graphite"
    >
      <div className="mn-grow flex h-full">
        <div className="bg-lime" style={{ width: width(ready) }} />
        <div className="bg-ice" style={{ width: width(drafting) }} />
      </div>
    </div>
  );
}
