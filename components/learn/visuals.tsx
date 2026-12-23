/*
 * Lesson visuals. Plain data in, markup out, no state, so they render on the server.
 * Used from MDX as <Flow nodes={[...]} /> and so on. See VISUALS.md in minified-studio/prompts.
 * Colours follow the brand: lime = the thing to look at, ice = secondary, slate = quiet.
 */

const box = "border border-graphite bg-carbon";
const label = "font-mono text-xs text-slate";

export function Figure({
  title,
  caption,
  children,
}: {
  title?: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={`mt-6 p-5 ${box}`}>
      {title && <p className={`mb-4 ${label}`}>{title}</p>}
      {children}
      {caption && <figcaption className="mt-4 text-sm text-slate">{caption}</figcaption>}
    </figure>
  );
}

/** A note set apart from the prose. kind: note (default), warn, tip. */
export function Callout({
  kind = "note",
  title,
  children,
}: {
  kind?: "note" | "warn" | "tip";
  title?: string;
  children: React.ReactNode;
}) {
  const edge = kind === "warn" ? "border-lime" : kind === "tip" ? "border-ice" : "border-slate";
  return (
    <aside className={`mt-6 border-l-2 ${edge} ${box} p-4`}>
      <p className={`font-mono text-xs ${kind === "warn" ? "text-lime" : "text-slate"}`}>
        {title ?? (kind === "warn" ? "Watch out" : kind === "tip" ? "Tip" : "Note")}
      </p>
      <div className="mt-1 text-sm leading-6">{children}</div>
    </aside>
  );
}

/** Boxes joined by arrows, left to right. Keep to six nodes. hot marks one node to look at. */
export function Flow({
  nodes,
  hot,
  title,
  caption,
}: {
  nodes: { label: string; sub?: string; arrow?: string }[];
  hot?: number;
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-start md:gap-0">
        {nodes.map((n, i) => (
          <li key={n.label} className="flex flex-1 flex-col items-stretch md:flex-row md:items-start">
            <div
              className={`flex-1 border p-3 ${i === hot ? "border-lime" : "border-graphite"}`}
            >
              <p className="font-display text-sm font-bold">{n.label}</p>
              {n.sub && <p className="mt-1 text-xs text-slate">{n.sub}</p>}
            </div>
            {i < nodes.length - 1 && (
              <div className="flex items-center justify-center px-2 py-1 font-mono text-xs text-slate md:py-3">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">{n.arrow ?? "→"}</span>
                {n.arrow && <span className="ml-1 md:hidden">{n.arrow}</span>}
              </div>
            )}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/** A stack of labelled layers, top first. hot marks one layer. */
export function Layers({
  layers,
  hot,
  title,
  caption,
}: {
  layers: { label: string; sub?: string }[];
  hot?: number;
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <ul className="space-y-1">
        {layers.map((l, i) => (
          <li
            key={l.label}
            className={`flex flex-wrap items-baseline justify-between gap-2 border p-3 ${
              i === hot ? "border-lime" : "border-graphite"
            }`}
          >
            <span className="font-display text-sm font-bold">{l.label}</span>
            {l.sub && <span className="text-xs text-slate">{l.sub}</span>}
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/**
 * A row of cells: an array, memory, or a string of bits.
 * marks puts a small tag under a cell index, for example pointers: { 0: "low", 4: "high" }.
 * hot lists the indexes to light up. dim lists the indexes to grey out.
 */
export function Cells({
  values,
  hot = [],
  dim = [],
  marks = {},
  indexes = true,
  title,
  caption,
}: {
  values: (string | number)[];
  hot?: number[];
  dim?: number[];
  marks?: Record<number, string>;
  indexes?: boolean;
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <div className="flex flex-wrap gap-1 overflow-x-auto">
        {values.map((v, i) => (
          <div key={i} className="flex min-w-14 flex-col items-center">
            <div
              className={`flex h-14 w-full items-center justify-center whitespace-nowrap border px-2 font-mono text-base transition-colors duration-300 ${
                hot.includes(i)
                  ? "border-lime bg-lime/10 text-lime"
                  : dim.includes(i)
                    ? "border-graphite text-slate opacity-50"
                    : "border-graphite"
              }`}
            >
              {v}
            </div>
            {indexes && <span className={`mt-1 ${label}`}>{i}</span>}
            <span className="h-4 font-mono text-[10px] text-ice">{marks[i] ?? ""}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/** A call stack or any stack of frames. Pass frames top first. */
export function Stack({
  frames,
  hot = 0,
  title,
  caption,
}: {
  frames: { name: string; detail?: string }[];
  hot?: number;
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title ?? "Stack, top first"} caption={caption}>
      <ul className="max-w-md space-y-1">
        {frames.map((f, i) => (
          <li
            key={`${f.name}-${i}`}
            className={`border p-3 ${i === hot ? "border-lime" : "border-graphite"}`}
          >
            <span className="font-mono text-sm">{f.name}</span>
            {f.detail && <span className="ml-3 text-xs text-slate">{f.detail}</span>}
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/** Two options side by side. Each side has a title and a few short lines. */
export function Compare({
  left,
  right,
  caption,
}: {
  left: { title: string; points: string[] };
  right: { title: string; points: string[] };
  caption?: string;
}) {
  return (
    <Figure caption={caption}>
      <div className="grid gap-4 md:grid-cols-2">
        {[left, right].map((side) => (
          <div key={side.title} className="border border-graphite p-4">
            <p className="font-display font-bold">{side.title}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {side.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/** Events in order. when is a short label such as a year or a step number. */
export function Timeline({
  events,
  title,
  caption,
}: {
  events: { when: string; what: string }[];
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <ol className="space-y-3 border-l border-graphite pl-4">
        {events.map((e) => (
          <li key={`${e.when}-${e.what}`}>
            <p className="font-mono text-xs text-lime">{e.when}</p>
            <p className="text-sm">{e.what}</p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/** A table with optional highlighted rows. Use for truth tables, comparisons, small data. */
export function Table({
  columns,
  rows,
  hot = [],
  title,
  caption,
}: {
  columns: string[];
  rows: (string | number)[][];
  hot?: number[];
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left font-mono text-sm [font-variant-ligatures:none]">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c} className="border-b border-graphite px-3 py-2 text-xs font-normal text-slate">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={hot.includes(i) ? "text-lime" : ""}>
                {r.map((cell, j) => (
                  <td key={j} className="border-b border-graphite px-3 py-2">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}

/** Numbered step cards side by side. Four steps at most; keep each body to one short line. */
export function Steps({
  items,
  title,
  caption,
}: {
  items: { title: string; body?: string }[];
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => (
          <li key={s.title} className="border border-graphite p-4">
            <span className="font-mono text-2xl text-lime">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-2 font-display font-bold">{s.title}</p>
            {s.body && <p className="mt-1 text-sm text-slate">{s.body}</p>}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/** Horizontal bars to compare sizes or counts. hot lights one bar. value is on any scale; bars scale to the largest. */
export function Bars({
  bars,
  hot,
  unit,
  title,
  caption,
}: {
  bars: { label: string; value: number; note?: string }[];
  hot?: number;
  unit?: string;
  title?: string;
  caption?: string;
}) {
  const max = Math.max(...bars.map((b) => b.value), 1);
  return (
    <Figure title={title} caption={caption}>
      <ul className="space-y-3">
        {bars.map((b, i) => (
          <li key={b.label}>
            <div className="flex justify-between font-mono text-xs text-slate">
              <span>{b.label}</span>
              <span className={i === hot ? "text-lime" : ""}>
                {b.value}
                {unit ? ` ${unit}` : ""}
                {b.note ? ` · ${b.note}` : ""}
              </span>
            </div>
            <div className="mt-1 h-3 w-full bg-ink">
              <div
                className={`mn-bar h-3 ${i === hot ? "bg-lime" : "bg-ice"}`}
                style={{ width: `${Math.max((b.value / max) * 100, 1.5)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Figure>
  );
}
