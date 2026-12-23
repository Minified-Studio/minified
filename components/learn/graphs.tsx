/*
 * Graph, counting and probability illustrations for lessons. Plain SVG, no scripts.
 * Motion is SVG animation (SMIL). Anything that moves is wrapped in <Animated>, which draws the moving
 * version (.mn-anim) and a still version (.mn-still) so people who ask for reduced motion see the final picture.
 * Colours: lime = the thing to look at, ice = secondary, graphite/slate = the rest.
 */
import { Figure } from "./visuals";

const T = "font-mono";

/** Draws `children` as the animated version and `still` as the reduced-motion version. */
function Animated({ still, children }: { still: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <g className="mn-anim">{children}</g>
      <g className="mn-still">{still}</g>
    </>
  );
}

/* ---------- Graph ---------- */

type GNode = { id: string; x: number; y: number; label?: string };
type GEdge = { from: string; to: string; label?: string | number };

/**
 * Nodes joined by edges. Coordinates are in a 500 x 260 box: x from 0 to 500, y from 0 to 260.
 * edges are { from, to, label? } using node ids. directed adds arrowheads. hot lists node ids to light up.
 * hotEdges lists edge indexes to light up. dim lists node ids to grey out (for example, not yet visited).
 * marks puts a small tag next to a node, such as a distance. walk is a list of node ids: a dot travels
 * along them and loops. Keep to ten nodes or fewer.
 */
export function Graph({
  nodes,
  edges,
  directed = false,
  hot = [],
  hotEdges = [],
  dim = [],
  marks = {},
  walk,
  title,
  caption,
}: {
  nodes: GNode[];
  edges: GEdge[];
  directed?: boolean;
  hot?: string[];
  hotEdges?: number[];
  dim?: string[];
  marks?: Record<string, string | number>;
  walk?: string[];
  title?: string;
  caption?: string;
}) {
  const r = 18;
  // A circle holds three characters; longer names get a box wide enough for them.
  const halfWidth = (n: { id: string; label?: string | number }) => Math.max(r, (String(n.label ?? n.id).length * 8.4 + 16) / 2);
  // How far from a node's centre an edge must stop, travelling in direction (ux, uy).
  const reach = (n: { id: string; label?: string | number }, ux: number, uy: number) => (halfWidth(n) === r ? r : Math.min(halfWidth(n) / Math.abs(ux || 1e-9), r / Math.abs(uy || 1e-9)));
  const at = (id: string) => nodes.find((n) => n.id === id)!;
  const path = walk && walk.length > 1 ? walk.map((id, i) => `${i ? "L" : "M"}${at(id).x} ${at(id).y}`).join(" ") : null;
  const dur = walk ? Math.max(walk.length - 1, 1) * 1.1 : 0;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 500 260" className="mx-auto w-full max-w-2xl" role="img" aria-label="A graph of nodes and edges">
        <defs>
          <marker id="g-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-slate" />
          </marker>
          <marker id="g-arrow-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-lime" />
          </marker>
        </defs>
        {edges.map((e, i) => {
          const a = at(e.from);
          const b = at(e.to);
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const x1 = a.x + (dx / len) * reach(a, dx / len, dy / len);
          const y1 = a.y + (dy / len) * reach(a, dx / len, dy / len);
          const stop = reach(b, dx / len, dy / len) + (directed ? 3 : 0);
          const x2 = b.x - (dx / len) * stop;
          const y2 = b.y - (dy / len) * stop;
          const on = hotEdges.includes(i);
          return (
            <g key={i}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={on ? "stroke-lime" : "stroke-slate"}
                strokeWidth={on ? 3 : 2}
                markerEnd={directed ? `url(#${on ? "g-arrow-hot" : "g-arrow"})` : undefined}
              />
              {e.label !== undefined && (
                <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 6} textAnchor="middle" fontSize="12" className={`${T} ${on ? "fill-lime" : "fill-ice"}`}>
                  {e.label}
                </text>
              )}
            </g>
          );
        })}
        {nodes.map((n) => {
          const on = hot.includes(n.id);
          const off = dim.includes(n.id);
          return (
            <g key={n.id} opacity={off ? 0.4 : 1}>
              <rect x={n.x - halfWidth(n)} y={n.y - r} width={halfWidth(n) * 2} height={r * 2} rx={r} className={`fill-ink ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="3" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" className={`${T} ${on ? "fill-lime" : "fill-paper"}`}>
                {n.label ?? n.id}
              </text>
              {marks[n.id] !== undefined && (
                <text x={n.x} y={n.y - r - 6} textAnchor="middle" fontSize="12" className={`${T} fill-ice`}>
                  {marks[n.id]}
                </text>
              )}
            </g>
          );
        })}
        {path && (
          <Animated still={null}>
            <circle r="7" className="fill-lime">
              <animateMotion path={path} dur={`${dur}s`} repeatCount="indefinite" />
            </circle>
          </Animated>
        )}
      </svg>
    </Figure>
  );
}

/* ---------- Dominoes ---------- */

/**
 * A row of dominoes that fall one after another, then reset. This is the picture for induction:
 * the first falls, and each one knocks over the next. labels name the dominoes. n is how many (at most 10).
 */
export function Dominoes({ n = 7, labels, title, caption }: { n?: number; labels?: string[]; title?: string; caption?: string }) {
  const gap = 56;
  const w = 40 + n * gap;
  const base = 120;
  const step = 0.45;
  const total = n * step + 2.5;
  const one = (i: number, fallen: boolean) => {
    const x = 30 + i * gap;
    return (
      <g key={i}>
        <rect
          x={x}
          y={base - 70}
          width="14"
          height="70"
          className={`fill-ink ${i === 0 ? "stroke-lime" : "stroke-ice"}`}
          strokeWidth="2"
          transform={fallen ? `rotate(72 ${x + 14} ${base})` : undefined}
        />
        <text x={x + 7} y={base + 22} textAnchor="middle" fontSize="12" className={`${T} fill-slate`}>
          {labels?.[i] ?? i + 1}
        </text>
      </g>
    );
  };
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${w} 150`} className="mx-auto w-full max-w-2xl" role="img" aria-label={`${n} dominoes falling in a chain`}>
        <line x1="8" y1={base} x2={w - 8} y2={base} className="stroke-graphite" strokeWidth="3" />
        <Animated still={Array.from({ length: n }, (_, i) => one(i, false))}>
          {Array.from({ length: n }, (_, i) => {
            const x = 30 + i * gap;
            const s = (i * step) / total;
            const e = Math.min(s + 0.4 / total, 0.9);
            return (
              <g key={i}>
                <rect x={x} y={base - 70} width="14" height="70" className={`fill-ink ${i === 0 ? "stroke-lime" : "stroke-ice"}`} strokeWidth="2">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values={`0 ${x + 14} ${base};0 ${x + 14} ${base};72 ${x + 14} ${base};72 ${x + 14} ${base};0 ${x + 14} ${base}`}
                    keyTimes={`0;${s};${e};0.92;1`}
                    dur={`${total}s`}
                    repeatCount="indefinite"
                  />
                </rect>
                <text x={x + 7} y={base + 22} textAnchor="middle" fontSize="12" className={`${T} fill-slate`}>
                  {labels?.[i] ?? i + 1}
                </text>
              </g>
            );
          })}
        </Animated>
      </svg>
    </Figure>
  );
}

/* ---------- Dice ---------- */

const PIPS: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [2, 0], [0, 2], [2, 2]],
  5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
  6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
};

function Face({ value, x, hot }: { value: number; x: number; hot?: boolean }) {
  return (
    <g>
      <rect x={x} y="8" width="64" height="64" rx="10" className={`fill-ink ${hot ? "stroke-lime" : "stroke-ice"}`} strokeWidth="3" />
      {PIPS[value].map(([c, r], i) => (
        <circle key={i} cx={x + 16 + c * 16} cy={24 + r * 16} r="5" className={hot ? "fill-lime" : "fill-paper"} />
      ))}
    </g>
  );
}

/**
 * Dice showing the values you give. With roll, they tumble through random faces for a moment, land on
 * these values, and repeat. Values 1 to 6.
 */
export function Dice({ values, roll = true, title, caption }: { values: number[]; roll?: boolean; title?: string; caption?: string }) {
  const w = values.length * 80 + 8;
  const tumble = [3, 5, 1, 6, 2, 4];
  const dur = 3.2;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${w} 80`} className="mx-auto w-full" style={{ maxWidth: w * 1.4 }} role="img" aria-label={`Dice showing ${values.join(", ")}`}>
        {roll ? (
          <Animated still={values.map((v, i) => <Face key={i} value={v} x={8 + i * 80} hot />)}>
            {values.map((v, i) => {
              const seq = [...tumble.slice(i % 3).concat(tumble.slice(0, i % 3)), v];
              const N = seq.length;
              return seq.map((face, k) => {
                const last = k === N - 1;
                const s = (k / N) * 0.6;
                const e = ((k + 1) / N) * 0.6;
                return (
                  <g key={`${i}-${k}`} opacity="0">
                    <Face value={face} x={8 + i * 80} hot={last} />
                    <animate
                      attributeName="opacity"
                      calcMode="discrete"
                      values={last ? "0;1;1" : "0;1;0;0"}
                      keyTimes={last ? `0;${s};1` : `0;${s};${e};1`}
                      dur={`${dur}s`}
                      repeatCount="indefinite"
                    />
                  </g>
                );
              });
            })}
          </Animated>
        ) : (
          values.map((v, i) => <Face key={i} value={v} x={8 + i * 80} hot />)
        )}
      </svg>
    </Figure>
  );
}

/* ---------- Distribution ---------- */

/**
 * Vertical bars that grow from nothing, to show how often each outcome came up. bars are { label, value }.
 * hot lights one bar. Use it for a sum of two dice, or any count by outcome. Up to about 13 bars.
 */
export function Distribution({
  bars,
  hot,
  unit,
  title,
  caption,
}: {
  bars: { label: string | number; value: number }[];
  hot?: number[];
  unit?: string;
  title?: string;
  caption?: string;
}) {
  const max = Math.max(...bars.map((b) => b.value), 1);
  const bw = 32;
  const gap = 8;
  const w = bars.length * (bw + gap) + gap;
  const H = 130;
  const bar = (b: { label: string | number; value: number }, i: number, animate: boolean) => {
    const h = (b.value / max) * H;
    const x = gap + i * (bw + gap);
    const on = hot?.includes(i);
    return (
      <g key={i}>
        <rect x={x} y={H + 10 - h} width={bw} height={h} className={on ? "fill-lime" : "fill-ice"}>
          {animate && (
            <>
              <animate attributeName="height" values={`0;${h};${h};0`} keyTimes="0;0.35;0.9;1" dur="6s" repeatCount="indefinite" />
              <animate attributeName="y" values={`${H + 10};${H + 10 - h};${H + 10 - h};${H + 10}`} keyTimes="0;0.35;0.9;1" dur="6s" repeatCount="indefinite" />
            </>
          )}
        </rect>
        <text x={x + bw / 2} y={H + 26} textAnchor="middle" fontSize="12" className={`${T} fill-slate`}>
          {b.label}
        </text>
        <text x={x + bw / 2} y={H + 4 - h} textAnchor="middle" fontSize="11" className={`${T} ${on ? "fill-lime" : "fill-paper"}`}>
          {b.value}
          {unit ?? ""}
        </text>
      </g>
    );
  };
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 -10 ${w} ${H + 46}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A bar chart of how often each outcome occurs">
        <line x1="0" y1={H + 10} x2={w} y2={H + 10} className="stroke-graphite" strokeWidth="2" />
        <Animated still={bars.map((b, i) => bar(b, i, false))}>{bars.map((b, i) => bar(b, i, true))}</Animated>
      </svg>
    </Figure>
  );
}

/* ---------- Pascal's triangle ---------- */

/**
 * Pascal's triangle with the given number of rows (row 0 is the single 1 at the top).
 * hot lights entries as [row, column] pairs. Each entry is the sum of the two above it, and also
 * the number of ways to choose column items from row items.
 */
export function Pascal({ rows = 6, hot = [], title, caption }: { rows?: number; hot?: [number, number][]; title?: string; caption?: string }) {
  const tri: number[][] = [];
  for (let r = 0; r < rows; r++) {
    tri.push(Array.from({ length: r + 1 }, (_, c) => (c === 0 || c === r ? 1 : tri[r - 1][c - 1] + tri[r - 1][c])));
  }
  return (
    <Figure title={title} caption={caption}>
      <div className="space-y-1">
        {tri.map((row, r) => (
          <div key={r} className="flex justify-center gap-1">
            {row.map((v, c) => {
              const on = hot.some(([hr, hc]) => hr === r && hc === c);
              return (
                <span key={c} className={`flex h-10 min-w-10 items-center justify-center border px-1 font-mono text-sm ${on ? "border-lime text-lime" : "border-graphite"}`}>
                  {v}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* ---------- Grid ---------- */

/**
 * A two-dimensional grid of cells, for sample spaces (all the outcomes of two dice) and tables of results.
 * rows is an array of rows. hot lists [row, column] cells to light up. Headers: colHeads and rowHeads.
 */
export function Grid({
  rows,
  hot = [],
  colHeads,
  rowHeads,
  title,
  caption,
}: {
  rows: (string | number)[][];
  hot?: [number, number][];
  colHeads?: (string | number)[];
  rowHeads?: (string | number)[];
  title?: string;
  caption?: string;
}) {
  return (
    <Figure title={title} caption={caption}>
      <div className="overflow-x-auto">
        <table className="mx-auto border-collapse font-mono text-sm">
          {colHeads && (
            <thead>
              <tr>
                {rowHeads && <th />}
                {colHeads.map((h) => (
                  <th key={h} className="h-8 w-12 text-xs font-normal text-slate">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {rowHeads && <th className="pr-2 text-xs font-normal text-slate">{rowHeads[r]}</th>}
                {row.map((v, c) => {
                  const on = hot.some(([hr, hc]) => hr === r && hc === c);
                  return (
                    <td key={c} className={`h-10 w-12 border text-center ${on ? "border-lime bg-ink text-lime" : "border-graphite"}`}>
                      {v}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}

/* ---------- Hanoi ---------- */

/**
 * The Towers of Hanoi: three pegs with disks. pegs lists the disks on each peg from the bottom up, using
 * 1 for the smallest. moved lights one disk. Use it inside a Stepper frame (hanoi) to show each move.
 */
export function Hanoi({ pegs, moved, title, caption }: { pegs: number[][]; moved?: number; title?: string; caption?: string }) {
  const xs = [90, 250, 410];
  const base = 150;
  const biggest = Math.max(...pegs.flat(), 3);
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 500 170" className="mx-auto w-full max-w-xl" role="img" aria-label="The Towers of Hanoi">
        <line x1="10" y1={base} x2="490" y2={base} className="stroke-graphite" strokeWidth="4" />
        {xs.map((x, p) => (
          <g key={p}>
            <line x1={x} y1="30" x2={x} y2={base} className="stroke-slate" strokeWidth="4" />
            <text x={x} y={base + 16} textAnchor="middle" fontSize="12" className={`${T} fill-slate`}>
              {"ABC"[p]}
            </text>
            {(pegs[p] ?? []).map((d, i) => {
              const w = 26 + (d / biggest) * 70;
              return (
                <g key={d}>
                  <rect x={x - w / 2} y={base - 20 * (i + 1)} width={w} height="18" rx="4" className={`fill-ink ${d === moved ? "stroke-lime" : "stroke-ice"}`} strokeWidth="3" />
                  <text x={x} y={base - 20 * (i + 1) + 13} textAnchor="middle" fontSize="12" className={`${T} ${d === moved ? "fill-lime" : "fill-paper"}`}>
                    {d}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    </Figure>
  );
}
