/*
 * Data structure illustrations for lessons. Plain SVG, no scripts, server-rendered.
 * Moving parts are drawn twice: animated (.mn-anim) and still (.mn-still) for reduced motion.
 * Colours: lime = look here, ice = secondary, graphite/slate = the rest.
 */
import { Figure } from "./visuals";

const T = "font-mono";

function Animated({ still, children }: { still: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <g className="mn-anim">{children}</g>
      <g className="mn-still">{still}</g>
    </>
  );
}

/* ---------- LinkedList ---------- */

/**
 * A linked list: boxes with a value and a pointer to the next box. items are the values, head first.
 * hot lights nodes. marks puts a tag above a node, such as head, prev or slow. cycleTo makes the last
 * node point back to the node at that index instead of to null. walk draws a marker that visits each
 * node in turn and repeats. Keep to seven nodes or fewer.
 */
export function LinkedList({
  items,
  hot = [],
  marks = {},
  cycleTo,
  walk = false,
  title,
  caption,
}: {
  items: (string | number)[];
  hot?: number[];
  marks?: Record<number, string>;
  cycleTo?: number;
  walk?: boolean;
  title?: string;
  caption?: string;
}) {
  const w = 64;
  const gap = 40;
  const x = (i: number) => 14 + i * (w + gap);
  const width = x(items.length) + 24;
  const y = 36;
  const h = 40;
  const n = items.length;
  const dur = n * 0.9;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${width} 140`} className="mx-auto w-full max-w-3xl" role="img" aria-label={`A linked list of ${n} nodes`}>
        <defs>
          <marker id="ll-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-slate" />
          </marker>
        </defs>
        {items.map((v, i) => {
          const on = hot.includes(i);
          return (
            <g key={i}>
              <rect x={x(i)} y={y} width={w} height={h} className={`fill-ink ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="3" />
              <line x1={x(i) + 42} y1={y} x2={x(i) + 42} y2={y + h} className={on ? "stroke-lime" : "stroke-graphite"} strokeWidth="2" />
              <text x={x(i) + 21} y={y + 25} textAnchor="middle" fontSize="15" className={`${T} ${on ? "fill-lime" : "fill-paper"}`}>
                {v}
              </text>
              <circle cx={x(i) + 53} cy={y + h / 2} r="4" className="fill-ice" />
              {marks[i] && (
                <text x={x(i) + w / 2} y={y - 10} textAnchor="middle" fontSize="12" className={`${T} fill-ice`}>
                  {marks[i]}
                </text>
              )}
              {i < n - 1 ? (
                <line x1={x(i) + 53} y1={y + h / 2} x2={x(i + 1) - 2} y2={y + h / 2} className="stroke-slate" strokeWidth="2" markerEnd="url(#ll-arrow)" />
              ) : cycleTo === undefined ? (
                <g>
                  <line x1={x(i) + 53} y1={y + h / 2} x2={x(i) + w + 12} y2={y + h / 2} className="stroke-slate" strokeWidth="2" />
                  <text x={x(i) + w + 16} y={y + h / 2 + 4} fontSize="12" className={`${T} fill-slate`}>
                    null
                  </text>
                </g>
              ) : (
                <path
                  d={`M${x(i) + 53} ${y + h / 2} C ${x(i) + 53} ${y + 80}, ${x(cycleTo) + 30} ${y + 80}, ${x(cycleTo) + 30} ${y + h + 2}`}
                  className="fill-none stroke-lime"
                  strokeWidth="2"
                  markerEnd="url(#ll-arrow)"
                />
              )}
            </g>
          );
        })}
        {walk && (
          <Animated still={null}>
            <rect y={y - 6} width={w + 12} height={h + 12} className="fill-none stroke-lime" strokeWidth="3" x={x(0) - 6}>
              <animate
                attributeName="x"
                calcMode="discrete"
                values={items.map((_, i) => x(i) - 6).join(";")}
                keyTimes={items.map((_, i) => (i / n).toFixed(3)).join(";")}
                dur={`${dur}s`}
                repeatCount="indefinite"
              />
            </rect>
          </Animated>
        )}
      </svg>
    </Figure>
  );
}

/* ---------- GridWalk ---------- */

/**
 * A grid stored in memory as one long row, with a marker that visits every cell in the order you choose.
 * order "row" goes across each row first (row-major, how most languages store grids). order "col" goes
 * down each column first. The strip underneath shows memory: watch how far the marker jumps in it.
 * rows is the grid as an array of rows. Keep to 4 x 4 or smaller.
 */
export function GridWalk({
  rows,
  order = "row",
  title,
  caption,
}: {
  rows: (string | number)[][];
  order?: "row" | "col";
  title?: string;
  caption?: string;
}) {
  const R = rows.length;
  const C = rows[0].length;
  const cell = 44;
  const gx = 20;
  const gy = 10;
  const stripY = gy + R * cell + 50;
  const sw = Math.min(36, 460 / (R * C));
  const sx = (k: number) => 20 + k * (sw + 2);
  const seq: { r: number; c: number; k: number }[] = [];
  if (order === "row") for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) seq.push({ r, c, k: r * C + c });
  else for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) seq.push({ r, c, k: r * C + c });
  const N = seq.length;
  const dur = N * 0.55 + 0.5;
  const kt = seq.map((_, i) => (i / N).toFixed(3)).join(";");
  const visit = (r: number, c: number) => seq.findIndex((s) => s.r === r && s.c === c) + 1;
  const W = Math.max(gx * 2 + C * cell, sx(R * C) + 20);
  const H = stripY + 60;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-xl" role="img" aria-label={`A grid visited ${order === "row" ? "row by row" : "column by column"}, and where each cell sits in memory`}>
        {rows.map((row, r) =>
          row.map((v, c) => (
            <g key={`${r}-${c}`}>
              <rect x={gx + c * cell} y={gy + 8 + r * cell} width={cell} height={cell} className="fill-ink stroke-graphite" strokeWidth="2" />
              <text x={gx + c * cell + cell / 2} y={gy + 8 + r * cell + 28} textAnchor="middle" fontSize="15" className={`${T} fill-paper`}>
                {v}
              </text>
              <g className="mn-still">
                <text x={gx + c * cell + 6} y={gy + 8 + r * cell + 13} fontSize="10" className={`${T} fill-lime`}>
                  {visit(r, c)}
                </text>
              </g>
            </g>
          )),
        )}
        <text x={gx} y={stripY - 8} fontSize="11" className={`${T} fill-slate`}>
          how it sits in memory, one after another
        </text>
        {seq
          .slice()
          .sort((a, b) => a.k - b.k)
          .map(({ r, c, k }) => (
            <g key={k}>
              <rect x={sx(k)} y={stripY} width={sw} height={sw} className="fill-ink stroke-graphite" strokeWidth="2" />
              <text x={sx(k) + sw / 2} y={stripY + sw / 2 + 5} textAnchor="middle" fontSize="12" className={`${T} fill-paper`}>
                {rows[r][c]}
              </text>
              <text x={sx(k) + sw / 2} y={stripY + sw + 14} textAnchor="middle" fontSize="9" className={`${T} fill-slate`}>
                {k}
              </text>
            </g>
          ))}
        <Animated still={null}>
          <rect width={cell} height={cell} className="fill-none stroke-lime" strokeWidth="4">
            <animate attributeName="x" calcMode="discrete" values={seq.map((s) => gx + s.c * cell).join(";")} keyTimes={kt} dur={`${dur}s`} repeatCount="indefinite" />
            <animate attributeName="y" calcMode="discrete" values={seq.map((s) => gy + 8 + s.r * cell).join(";")} keyTimes={kt} dur={`${dur}s`} repeatCount="indefinite" />
          </rect>
          <rect y={stripY - 3} width={sw + 6} height={sw + 6} className="fill-none stroke-lime" strokeWidth="3">
            <animate attributeName="x" calcMode="discrete" values={seq.map((s) => sx(s.k) - 3).join(";")} keyTimes={kt} dur={`${dur}s`} repeatCount="indefinite" />
          </rect>
        </Animated>
      </svg>
    </Figure>
  );
}

/* ---------- Tube: stack, queue, deque ---------- */

/**
 * A stack, queue or deque drawn as a tube you push things into.
 * kind "stack": items listed bottom first, in and out at the top (last in, first out).
 * kind "queue": items listed front first, in at the back and out at the front (first in, first out).
 * kind "deque": like a queue, but both ends take and give.
 * hot lights items. flow adds a small marker that goes in and out, to show which end is used.
 */
export function Tube({
  kind,
  items,
  hot = [],
  flow = false,
  title,
  caption,
}: {
  kind: "stack" | "queue" | "deque";
  items: (string | number)[];
  hot?: number[];
  flow?: boolean;
  title?: string;
  caption?: string;
}) {
  if (kind === "stack") {
    const h = 36;
    const slots = Math.max(items.length, 4);
    const H = slots * h + 70;
    const x = 80;
    const top = 40;
    return (
      <Figure title={title} caption={caption}>
        <svg viewBox={`0 0 280 ${H}`} className="mx-auto w-full max-w-xs" role="img" aria-label="A stack">
          <path d={`M${x} ${top} V${H - 14} H${x + 120} V${top}`} className="fill-none stroke-slate" strokeWidth="3" />
          {items.map((v, i) => {
            const y = H - 14 - (i + 1) * h;
            const on = hot.includes(i);
            return (
              <g key={i}>
                <rect x={x + 6} y={y + 3} width="108" height={h - 6} className={`fill-ink ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="2" />
                <text x={x + 60} y={y + h / 2 + 5} textAnchor="middle" fontSize="15" className={`${T} ${on ? "fill-lime" : "fill-paper"}`}>
                  {v}
                </text>
              </g>
            );
          })}
          <text x={x + 130} y={H - 14 - items.length * h + h / 2 + 4} fontSize="12" className={`${T} fill-ice`}>
            ← top
          </text>
          <text x={x + 60} y="20" textAnchor="middle" fontSize="11" className={`${T} fill-slate`}>
            push and pop here
          </text>
          {flow && (
            <Animated still={null}>
              <rect width="14" height="14" x="-7" y="-7" className="fill-lime">
                <animateMotion path={`M${x + 60} 30 V${H - 14 - items.length * h - 8}`} dur="2.4s" keyPoints="0;1;1;0" keyTimes="0;0.4;0.6;1" calcMode="linear" repeatCount="indefinite" />
              </rect>
            </Animated>
          )}
        </svg>
      </Figure>
    );
  }
  const w = 62;
  const slots = Math.max(items.length, 4);
  const W = slots * w + 140;
  const x0 = 70;
  const y = 40;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} 120`} className="mx-auto w-full max-w-2xl" role="img" aria-label={kind === "queue" ? "A queue" : "A deque"}>
        <path d={`M${x0} ${y} H${x0 + slots * w} M${x0} ${y + 44} H${x0 + slots * w}`} className="fill-none stroke-slate" strokeWidth="3" />
        {items.map((v, i) => {
          const on = hot.includes(i);
          return (
            <g key={i}>
              <rect x={x0 + i * w + 4} y={y + 4} width={w - 8} height="36" className={`fill-ink ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="2" />
              <text x={x0 + i * w + w / 2} y={y + 28} textAnchor="middle" fontSize="15" className={`${T} ${on ? "fill-lime" : "fill-paper"}`}>
                {v}
              </text>
            </g>
          );
        })}
        <text x={x0 - 8} y={y + 26} textAnchor="end" fontSize="12" className={`${T} fill-ice`}>
          {kind === "queue" ? "out ←" : "← ↔"}
        </text>
        <text x={x0 + slots * w + 8} y={y + 26} fontSize="12" className={`${T} fill-ice`}>
          {kind === "queue" ? "← in" : "↔ →"}
        </text>
        <text x={x0 + w / 2} y={y - 10} textAnchor="middle" fontSize="11" className={`${T} fill-slate`}>
          front
        </text>
        <text x={x0 + (Math.max(items.length, 1) - 0.5) * w} y={y + 70} textAnchor="middle" fontSize="11" className={`${T} fill-slate`}>
          back
        </text>
        {flow && (
          <Animated still={null}>
            <rect width="14" height="14" x="-7" y="-7" className="fill-lime">
              <animateMotion path={`M${x0 + slots * w + 20} ${y + 22} H${x0 - 30}`} dur="3s" repeatCount="indefinite" />
            </rect>
          </Animated>
        )}
      </svg>
    </Figure>
  );
}

/* ---------- Ring: circular buffer ---------- */

/**
 * A circular buffer: a fixed row of slots bent into a ring. slots holds the values ("" is empty).
 * head is the index of the oldest item (where you read). tail is the index of the next free slot
 * (where you write). Both markers wrap around the ring.
 */
export function Ring({
  slots,
  head,
  tail,
  title,
  caption,
}: {
  slots: (string | number)[];
  head: number;
  tail: number;
  title?: string;
  caption?: string;
}) {
  const n = slots.length;
  const cx = 160;
  const cy = 150;
  const r = 90;
  const pos = (i: number, rad = r) => {
    const t = (i / n) * 2 * Math.PI - Math.PI / 2;
    return [cx + rad * Math.cos(t), cy + rad * Math.sin(t)] as const;
  };
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 320 300" className="mx-auto w-full max-w-xs" role="img" aria-label="A circular buffer">
        <circle cx={cx} cy={cy} r={r + 28} className="fill-none stroke-graphite" strokeWidth="1" strokeDasharray="3 5" />
        {slots.map((v, i) => {
          const [x, y] = pos(i);
          const filled = v !== "";
          const [lx, ly] = pos(i, r + 50);
          return (
            <g key={i}>
              <rect x={x - 20} y={y - 18} width="40" height="36" className={`fill-ink ${filled ? "stroke-ice" : "stroke-graphite"}`} strokeWidth="2" strokeDasharray={filled ? undefined : "4 3"} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="14" className={`${T} fill-paper`}>
                {v}
              </text>
              <text x={lx} y={ly + 4} textAnchor="middle" fontSize="10" className={`${T} fill-slate`}>
                {i}
              </text>
            </g>
          );
        })}
        {(() => {
          const [hx, hy] = pos(head, r - 38);
          const [tx, ty] = pos(tail, r - 38);
          const same = head === tail;
          return (
            <g>
              <text x={hx} y={hy + (same ? -6 : 4)} textAnchor="middle" fontSize="12" className={`${T} fill-lime`}>
                head
              </text>
              <text x={tx} y={ty + (same ? 10 : 4)} textAnchor="middle" fontSize="12" className={`${T} fill-ice`}>
                tail
              </text>
            </g>
          );
        })()}
      </svg>
    </Figure>
  );
}

/* ---------- HashTable ---------- */

/**
 * A hash table with chaining: a column of numbered buckets, and each bucket holds a chain of the
 * keys that landed in it. buckets is one array per bucket. hot lights a bucket by index.
 * fly sends a key marker from the top into a bucket, and repeats.
 */
export function HashTable({
  buckets,
  hot,
  fly,
  title,
  caption,
}: {
  buckets: (string | number)[][];
  hot?: number;
  fly?: { label: string; to: number };
  title?: string;
  caption?: string;
}) {
  const row = 44;
  const top = fly ? 40 : 10;
  const longest = Math.max(...buckets.map((b) => b.length), 1);
  const W = 90 + longest * 84 + 40;
  const H = top + buckets.length * row + 10;
  const ry = (i: number) => top + i * row + row / 2;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A hash table with buckets and chains">
        <defs>
          <marker id="ht-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-slate" />
          </marker>
        </defs>
        {buckets.map((chain, i) => {
          const on = hot === i;
          return (
            <g key={i}>
              <rect x="14" y={ry(i) - 17} width="44" height="34" className={`fill-ink ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="2" />
              <text x="36" y={ry(i) + 5} textAnchor="middle" fontSize="14" className={`${T} ${on ? "fill-lime" : "fill-slate"}`}>
                {i}
              </text>
              {chain.map((k, j) => (
                <g key={j}>
                  {j === 0 ? (
                    <line x1="58" y1={ry(i)} x2="88" y2={ry(i)} className="stroke-slate" strokeWidth="2" markerEnd="url(#ht-arrow)" />
                  ) : (
                    <line x1={90 + (j - 1) * 84 + 60} y1={ry(i)} x2={90 + j * 84 - 2} y2={ry(i)} className="stroke-slate" strokeWidth="2" markerEnd="url(#ht-arrow)" />
                  )}
                  <rect x={90 + j * 84} y={ry(i) - 15} width="60" height="30" className={`fill-ink ${on ? "stroke-lime" : "stroke-ice"}`} strokeWidth="2" />
                  <text x={90 + j * 84 + 30} y={ry(i) + 5} textAnchor="middle" fontSize="13" className={`${T} fill-paper`}>
                    {k}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
        {fly && (
          <Animated still={null}>
            <g>
              <rect x="-24" y="-11" width="48" height="22" className="fill-lime" />
              <text y="4" textAnchor="middle" fontSize="12" className={`${T} fill-ink`}>
                {fly.label}
              </text>
              <animateMotion path={`M${W - 60} 16 L36 ${ry(fly.to)}`} dur="3s" keyPoints="0;0;1;1" keyTimes="0;0.15;0.7;1" calcMode="linear" repeatCount="indefinite" />
            </g>
          </Animated>
        )}
      </svg>
    </Figure>
  );
}

/* ---------- Tree ---------- */

type TreeNode = { v: string | number; kids?: (TreeNode | null)[] };

/**
 * A tree, drawn top down. Give the root as { v: value, kids: [...] }. Use null in kids to leave a gap, so a
 * binary tree keeps its left and right places: { v: 5, kids: [null, { v: 8 }] } has no left child.
 * Values must be unique. hot lights nodes by value. marks puts a tag beside a node by value.
 * dim greys nodes. walk is a list of values: a dot travels along them and repeats.
 */
export function Tree({
  root,
  hot = [],
  dim = [],
  marks = {},
  walk,
  title,
  caption,
}: {
  root: TreeNode;
  hot?: (string | number)[];
  dim?: (string | number)[];
  marks?: Record<string, string>;
  walk?: (string | number)[];
  title?: string;
  caption?: string;
}) {
  const pos = new Map<string | number, { x: number; y: number }>();
  const edges: [string | number, string | number][] = [];
  const width = (n: TreeNode | null): number => (n === null ? 1 : n.kids && n.kids.length ? Math.max(1, n.kids.reduce((s, k) => s + width(k), 0)) : 1);
  let maxDepth = 0;
  const place = (n: TreeNode, left: number, depth: number) => {
    maxDepth = Math.max(maxDepth, depth);
    const w = width(n);
    pos.set(n.v, { x: left + w / 2, y: depth });
    let cursor = left;
    for (const k of n.kids ?? []) {
      const kw = width(k);
      if (k) {
        edges.push([n.v, k.v]);
        place(k, cursor, depth + 1);
      }
      cursor += kw;
    }
  };
  place(root, 0, 0);
  const total = width(root);
  const W = 500;
  const H = maxDepth * 62 + 56;
  const X = (u: number) => 20 + (u / total) * (W - 40);
  const Y = (d: number) => 26 + d * 62;
  const r = 17;
  const boxWidth = (v: string | number) => Math.max(r * 2, String(v).length * 7.8 + 18);
  const key = (v: string | number) => String(v);
  const path =
    walk && walk.length > 1
      ? walk.map((v, i) => `${i ? "L" : "M"}${X(pos.get(v)!.x)} ${Y(pos.get(v)!.y)}`).join(" ")
      : null;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A tree of nodes">
        {edges.map(([a, b], i) => {
          const pa = pos.get(a)!;
          const pb = pos.get(b)!;
          const on = hot.includes(a) && hot.includes(b);
          return <line key={i} x1={X(pa.x)} y1={Y(pa.y)} x2={X(pb.x)} y2={Y(pb.y)} className={on ? "stroke-lime" : "stroke-slate"} strokeWidth={on ? 3 : 2} />;
        })}
        {[...pos.entries()].map(([v, p]) => {
          const on = hot.includes(v);
          const off = dim.includes(v);
          return (
            <g key={key(v)} opacity={off ? 0.35 : 1}>
              {/* A circle holds three characters; longer names get a box wide enough for them. */}
              <rect x={X(p.x) - boxWidth(v) / 2} y={Y(p.y) - r} width={boxWidth(v)} height={r * 2} rx={r} className={`fill-ink ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="3" />
              <text x={X(p.x)} y={Y(p.y) + 5} textAnchor="middle" fontSize="13" className={`${T} ${on ? "fill-lime" : "fill-paper"}`}>
                {v}
              </text>
              {marks[key(v)] && (
                <text x={X(p.x) + boxWidth(v) / 2 + 5} y={Y(p.y) - 8} fontSize="11" className={`${T} fill-ice`}>
                  {marks[key(v)]}
                </text>
              )}
            </g>
          );
        })}
        {path && (
          <Animated still={null}>
            <circle r="7" className="fill-lime">
              <animateMotion path={path} dur={`${Math.max(walk!.length - 1, 1) * 1.1}s`} repeatCount="indefinite" />
            </circle>
          </Animated>
        )}
      </svg>
    </Figure>
  );
}
