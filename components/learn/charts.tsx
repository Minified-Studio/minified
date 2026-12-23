/*
 * Charts and measurement illustrations for lessons. Plain SVG, no scripts, server-rendered.
 * Anything that moves is drawn twice: animated (.mn-anim) and still (.mn-still), so people who ask
 * for reduced motion see the finished picture. Colours: lime = look here, ice = secondary, slate = quiet.
 */
import { Figure } from "./visuals";

const T = "font-mono";
const COLORS = ["stroke-lime", "stroke-ice", "stroke-paper", "stroke-slate"];
const FILLS = ["fill-lime", "fill-ice", "fill-paper", "fill-slate"];

function Animated({ still, children }: { still: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <g className="mn-anim">{children}</g>
      <g className="mn-still">{still}</g>
    </>
  );
}

/* ---------- LineChart ---------- */

/**
 * Lines on axes: how a cost grows with the input size. series are { name, points: [x, y][] }.
 * hot lights one series (by index). The lines draw themselves, hold, and repeat.
 * xLabel and yLabel name the axes. Keep to four series. Values start at zero.
 */
export function LineChart({
  series,
  hot = 0,
  xLabel,
  yLabel,
  title,
  caption,
}: {
  series: { name: string; points: [number, number][] }[];
  hot?: number;
  xLabel?: string;
  yLabel?: string;
  title?: string;
  caption?: string;
}) {
  const L = 52;
  const R = Math.max(90, ...series.map((s) => s.name.length * 7.3 + 12));
  const Tp = 16;
  const B = 40;
  const W = 500;
  const H = 260;
  const maxX = Math.max(...series.flatMap((s) => s.points.map((p) => p[0])), 1);
  const maxY = Math.max(...series.flatMap((s) => s.points.map((p) => p[1])), 1);
  const x = (v: number) => L + (v / maxX) * (W - L - R);
  const y = (v: number) => H - B - (v / maxY) * (H - B - Tp);
  // Number the x axis at the data points, skipping any number that would run into the one before it.
  const xTicks = [...new Set(series.flatMap((s) => s.points.map((p) => p[0])))]
    .sort((a, b) => a - b)
    .reduce<number[]>((kept, v) => {
      const last = kept.at(-1);
      const room = last === undefined || x(v) - x(last) >= (String(v).length + String(last).length) * 3.5 + 8;
      return room ? [...kept, v] : kept;
    }, []);
  const d = (pts: [number, number][]) => pts.map(([a, b], i) => `${i ? "L" : "M"}${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join(" ");
  const line = (s: (typeof series)[number], i: number, animate: boolean) => (
    <path
      key={i}
      d={d(s.points)}
      pathLength={1}
      className={`fill-none ${COLORS[i % 4]}`}
      strokeWidth={i === hot ? 3.5 : 2}
      strokeDasharray={animate ? "1 1" : undefined}
      strokeLinecap="round"
    >
      {animate && <animate attributeName="stroke-dashoffset" values="1;0;0;1" keyTimes="0;0.35;0.92;1" dur="7s" repeatCount="indefinite" />}
    </path>
  );
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A line chart of cost against input size">
        <line x1={L} y1={H - B} x2={W - R + 10} y2={H - B} className="stroke-graphite" strokeWidth="2" />
        <line x1={L} y1={Tp} x2={L} y2={H - B} className="stroke-graphite" strokeWidth="2" />
        {xLabel && (
          <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle" fontSize="12" className={`${T} fill-slate`}>
            {xLabel}
          </text>
        )}
        {yLabel && (
          <text x="12" y={(Tp + H - B) / 2} textAnchor="middle" fontSize="12" className={`${T} fill-slate`} transform={`rotate(-90 12 ${(Tp + H - B) / 2})`}>
            {yLabel}
          </text>
        )}
        {xTicks.map((v) => (
          <text key={`x${v}`} x={x(v)} y={H - B + 15} textAnchor="middle" fontSize="11" className={`${T} fill-slate`}>
            {v}
          </text>
        ))}
        {[0, maxY].map((v) => (
          <text key={`y${v}`} x={L - 7} y={y(v) + 4} textAnchor="end" fontSize="11" className={`${T} fill-slate`}>
            {v}
          </text>
        ))}
        <Animated still={series.map((s, i) => line(s, i, false))}>{series.map((s, i) => line(s, i, true))}</Animated>
        {series.map((s, i) => {
          const [lx, ly] = s.points[s.points.length - 1];
          return (
            <text key={s.name} x={x(lx) + 6} y={y(ly) + 4} fontSize="12" className={`${T} ${FILLS[i % 4]}`}>
              {s.name}
            </text>
          );
        })}
      </svg>
    </Figure>
  );
}

/* ---------- Race ---------- */

/**
 * Horizontal bars that fill up one after another, like runners: how much work each case does.
 * runners are { label, value, note? }. hot lights one. All bars share one scale (the largest value, or max).
 */
export function Race({
  runners,
  hot,
  max,
  unit,
  title,
  caption,
}: {
  runners: { label: string; value: number; note?: string }[];
  hot?: number;
  max?: number;
  unit?: string;
  title?: string;
  caption?: string;
}) {
  const top = max ?? Math.max(...runners.map((r) => r.value), 1);
  // Widen the label column for long labels, so they are not cut off on the left.
  const lw = Math.max(130, ...runners.map((r) => r.label.length * 7.2 + 16));
  // Shorten the bars when a value and its note would run off the right edge (about 7.2 units a character).
  const text = (r: (typeof runners)[number]) => `${r.value}${unit ? ` ${unit}` : ""}${r.note ? ` · ${r.note}` : ""}`;
  const bw = Math.max(60, Math.min(300, ...runners.map((r) => (570 - lw - 12 - text(r).length * 7.2) / Math.max(r.value / top, 0.01))));
  // Bars stop shrinking at 60, so widen the whole picture if a long value still would not fit.
  const width = Math.max(570, ...runners.map((r) => lw + Math.max((r.value / top) * bw, 2) + 12 + text(r).length * 7.2));
  const rowH = 36;
  const H = runners.length * rowH + 8;
  const total = runners.length * 0.6 + 3;
  const bar = (r: (typeof runners)[number], i: number, animate: boolean) => {
    const w = Math.max((r.value / top) * bw, 2);
    const on = i === hot;
    const s = (i * 0.6) / total;
    const e = Math.min(s + 1.2 / total, 0.85);
    return (
      <g key={i}>
        <text x={lw - 8} y={i * rowH + 24} textAnchor="end" fontSize="12" className={`${T} ${on ? "fill-lime" : "fill-slate"}`}>
          {r.label}
        </text>
        <rect x={lw} y={i * rowH + 10} width={w} height="18" className={on ? "fill-lime" : "fill-ice"}>
          {animate && <animate attributeName="width" values={`0;0;${w};${w};0`} keyTimes={`0;${s};${e};0.94;1`} dur={`${total}s`} repeatCount="indefinite" />}
        </rect>
        <text x={lw + w + 8} y={i * rowH + 24} fontSize="12" className={`${T} fill-paper`}>
          {r.value}
          {unit ? ` ${unit}` : ""}
          {r.note ? ` · ${r.note}` : ""}
        </text>
      </g>
    );
  };
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${width} ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="Bars showing the work done in each case">
        <Animated still={runners.map((r, i) => bar(r, i, false))}>{runners.map((r, i) => bar(r, i, true))}</Animated>
      </svg>
    </Figure>
  );
}

/* ---------- Flame ---------- */

/**
 * A flame graph: where a program spent its time. Each frame is a function. start and end are percentages
 * of total time (0 to 100). depth 0 is the bottom (the entry point), and callees stack above their callers.
 * A wide frame means a lot of time. hot lights one frame by index.
 */
export function Flame({
  frames,
  hot,
  title,
  caption,
}: {
  frames: { name: string; start: number; end: number; depth: number }[];
  hot?: number;
  title?: string;
  caption?: string;
}) {
  const maxDepth = Math.max(...frames.map((f) => f.depth));
  const rowH = 30;
  const H = (maxDepth + 1) * rowH + 20;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 500 ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A flame graph of where time was spent">
        {frames.map((f, i) => {
          const x = 4 + (f.start / 100) * 492;
          const w = ((f.end - f.start) / 100) * 492 - 2;
          const y = (maxDepth - f.depth) * rowH + 4;
          const on = i === hot;
          return (
            <g key={i}>
              <rect x={x} y={y} width={w} height={rowH - 4} className={`${on ? "fill-lime" : "fill-carbon stroke-ice"}`} strokeWidth="1.5" />
              {w > 46 && (
                <text x={x + 6} y={y + 17} fontSize="12" className={`${T} ${on ? "fill-ink" : "fill-paper"}`}>
                  {f.name} {Math.round(f.end - f.start)}%
                </text>
              )}
            </g>
          );
        })}
        <line x1="4" y1={H - 12} x2="496" y2={H - 12} className="stroke-graphite" strokeWidth="2" />
        <text x="250" y={H - 1} textAnchor="middle" fontSize="11" className={`${T} fill-slate`}>
          width = share of total time
        </text>
      </svg>
    </Figure>
  );
}

/* ---------- Seesaw ---------- */

/**
 * A balance for a trade-off. left and right name the two sides. tilt is in degrees: positive sinks the
 * right side. The beam rocks gently around the tilt, then repeats.
 */
export function Seesaw({
  left,
  right,
  tilt = 0,
  title,
  caption,
}: {
  left: string;
  right: string;
  tilt?: number;
  title?: string;
  caption?: string;
}) {
  const beam = (_: number, animate: boolean) => (
    <g transform={animate ? undefined : `rotate(${tilt} 250 110)`}>
      {animate && <animateTransform attributeName="transform" type="rotate" values={`${tilt - 4} 250 110;${tilt + 4} 250 110;${tilt - 4} 250 110`} dur="4s" repeatCount="indefinite" />}
      <rect x="60" y="104" width="380" height="12" rx="4" className="fill-slate" />
      <rect x="50" y="64" width="140" height="40" className="fill-carbon stroke-ice" strokeWidth="2" />
      <text x="120" y="89" textAnchor="middle" fontSize="13" className={`${T} fill-paper`}>
        {left}
      </text>
      <rect x="310" y="64" width="140" height="40" className="fill-carbon stroke-lime" strokeWidth="2" />
      <text x="380" y="89" textAnchor="middle" fontSize="13" className={`${T} fill-paper`}>
        {right}
      </text>
    </g>
  );
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 500 170" className="mx-auto w-full max-w-xl" role="img" aria-label={`A balance between ${left} and ${right}`}>
        <polygon points="250,116 220,160 280,160" className="fill-graphite" />
        <Animated still={beam(0, false)}>{beam(0, true)}</Animated>
      </svg>
    </Figure>
  );
}

/* ---------- Intervals ---------- */

/**
 * Stretches of a number line, one per row, like meetings in a diary or bookings on a timeline.
 * items are { from, to, label? }: each is drawn as a bar from from to to, in order, one row each.
 * hot lights bars by index. dim greys bars by index. line draws a vertical marker at that number.
 * sweep makes a marker travel from the smallest number to the largest, and repeat. Keep to eight rows.
 */
export function Intervals({
  items,
  hot = [],
  dim = [],
  line,
  sweep = false,
  title,
  caption,
}: {
  items: { from: number; to: number; label?: string }[];
  hot?: number[];
  dim?: number[];
  line?: number;
  sweep?: boolean;
  title?: string;
  caption?: string;
}) {
  const lo = Math.min(...items.map((i) => i.from));
  const hi = Math.max(...items.map((i) => i.to));
  const left = 30;
  const right = 480;
  const span = Math.max(hi - lo, 1);
  const X = (n: number) => left + ((n - lo) / span) * (right - left);
  const rowH = 28;
  const top = 12;
  const H = top + items.length * rowH + 34;
  const step = span <= 20 ? 1 : span <= 60 ? 5 : 10;
  const ticks: number[] = [];
  for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) ticks.push(t);
  const sweepLine = (
    <line x1={X(lo)} x2={X(lo)} y1={top - 6} y2={top + items.length * rowH} className="stroke-ice" strokeWidth="2">
      <animate attributeName="x1" values={`${X(lo)};${X(hi)}`} dur="6s" repeatCount="indefinite" />
      <animate attributeName="x2" values={`${X(lo)};${X(hi)}`} dur="6s" repeatCount="indefinite" />
    </line>
  );
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 500 ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="Stretches on a number line">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={top - 6} y2={top + items.length * rowH} className="stroke-graphite" strokeWidth="1" />
            <text x={X(t)} y={top + items.length * rowH + 16} textAnchor="middle" fontSize="11" className={`${T} fill-slate`}>
              {t}
            </text>
          </g>
        ))}
        {items.map((it, i) => {
          const on = hot.includes(i);
          const off = dim.includes(i);
          const y = top + i * rowH + 4;
          const w = Math.max(X(it.to) - X(it.from), 4);
          return (
            <g key={i} opacity={off ? 0.35 : 1}>
              <rect x={X(it.from)} y={y} width={w} height={rowH - 10} rx="4" className={on ? "fill-lime" : "fill-ice"} fillOpacity={on ? 1 : 0.55} />
              <text x={X(it.from) + w / 2} y={y + 12} textAnchor="middle" fontSize="11" className={`${T} fill-ink`}>
                {it.label ?? `${it.from}–${it.to}`}
              </text>
            </g>
          );
        })}
        {line !== undefined && <line x1={X(line)} x2={X(line)} y1={top - 6} y2={top + items.length * rowH} className="stroke-lime" strokeWidth="2" strokeDasharray="5 3" />}
        {sweep && (
          <Animated still={null}>{sweepLine}</Animated>
        )}
      </svg>
    </Figure>
  );
}

/* ---------- Gantt ---------- */

/**
 * Who runs when. One row per job; lime blocks are time running, a dashed line is time spent waiting.
 * rows are { label, arrive?, runs: [[from, to], ...] }. until is the right-hand end of the time axis
 * (give the same value in every frame of a Stepper so the scale stays still). now draws the chart only
 * up to that moment. play sends a time marker across, repeatedly. waits={false} hides the waiting totals. Keep to five rows.
 */
export function Gantt({
  rows,
  until,
  now,
  play = false,
  waits = true,
  title,
  caption,
}: {
  rows: { label: string; arrive?: number; runs: [number, number][] }[];
  until?: number;
  now?: number;
  play?: boolean;
  waits?: boolean;
  title?: string;
  caption?: string;
}) {
  const end = until ?? Math.max(...rows.flatMap((r) => r.runs.map((x) => x[1])));
  const clip = now ?? end;
  // Widen the label column for long row names, so they do not run into the chart.
  const left = Math.max(56, ...rows.map((r) => r.label.length * 7.8 + 20));
  const right = 440;
  const X = (n: number) => left + (n / Math.max(end, 1)) * (right - left);
  const rowH = 34;
  const H = rows.length * rowH + 40;
  const marker = (
    <line x1={left} x2={left} y1="4" y2={rows.length * rowH + 4} className="stroke-ice" strokeWidth="2">
      <animate attributeName="x1" values={`${left};${X(end)}`} dur="8s" repeatCount="indefinite" />
      <animate attributeName="x2" values={`${left};${X(end)}`} dur="8s" repeatCount="indefinite" />
    </line>
  );
  return (
    <Figure title={title} caption={caption}>
      <svg
        viewBox={`0 0 500 ${H}`}
        className="mx-auto w-full max-w-2xl"
        role="img"
        aria-label={rows.map((r) => `${r.label} runs ${r.runs.map((x) => `${x[0]} to ${x[1]}`).join(", ")}`).join("; ")}
      >
        {Array.from({ length: end + 1 }, (_, t) => t)
          .filter((t) => t % Math.max(1, Math.ceil(end / 15)) === 0)
          .map((t) => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1="4" y2={rows.length * rowH + 4} className="stroke-graphite" />
            <text x={X(t)} y={rows.length * rowH + 20} textAnchor="middle" fontSize="10" className={`${T} fill-slate`}>
              {t}
            </text>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = 8 + i * rowH;
          const finish = Math.max(...r.runs.map((x) => x[1]), r.arrive ?? 0);
          const done = finish <= clip;
          const waited = finish - (r.arrive ?? 0) - r.runs.reduce((sum, x) => sum + x[1] - x[0], 0);
          return (
            <g key={r.label}>
              <text x="8" y={y + 17} fontSize="13" className={`${T} fill-paper`}>
                {r.label}
              </text>
              {(r.arrive ?? 0) <= clip && (
                <line x1={X(r.arrive ?? 0)} x2={X(Math.min(finish, clip))} y1={y + 13} y2={y + 13} className="stroke-slate" strokeWidth="2" strokeDasharray="3 4" />
              )}
              {r.runs
                .filter((x) => x[0] < clip)
                .map(([from, to]) => (
                  <rect key={from} x={X(from) + 1} y={y + 2} width={Math.max(X(Math.min(to, clip)) - X(from) - 2, 2)} height="22" rx="3" className="fill-lime" />
                ))}
              {done && waits && (
                <text x="494" y={y + 17} textAnchor="end" fontSize="10" className={`${T} fill-ice`}>
                  waited {waited}
                </text>
              )}
            </g>
          );
        })}
        {now !== undefined && <line x1={X(now)} x2={X(now)} y1="4" y2={rows.length * rowH + 4} className="stroke-ice" strokeWidth="2" />}
        {play && <Animated still={null}>{marker}</Animated>}
      </svg>
    </Figure>
  );
}

/* ---------- Levels ---------- */

/**
 * A recursion drawn level by level: one row per level, one box per call, the row's total on the right.
 * levels are { jobs, size, each }: how many calls, the problem size of each, and the work each does
 * itself. upto shows only the first rows, for a Stepper. Keep a row to eight boxes or fewer.
 */
export function Levels({
  levels,
  upto,
  title,
  caption,
}: {
  levels: { jobs: number; size: number; each: number }[];
  upto?: number;
  title?: string;
  caption?: string;
}) {
  const shown = upto ?? levels.length;
  const rowH = 46;
  const H = levels.length * rowH + 30;
  const span = 340;
  const total = levels.slice(0, shown).reduce((sum, l) => sum + l.jobs * l.each, 0);
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 500 ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label={`Work per level: ${levels.slice(0, shown).map((l) => l.jobs * l.each).join(", ")}; total ${total}`}>
        {levels.slice(0, shown).map((l, row) => {
          const w = span / l.jobs;
          const y = row * rowH + 4;
          return (
            <g key={row}>
              {Array.from({ length: l.jobs }, (_, j) => {
                const x = 10 + j * w + 3;
                const box = (
                  <>
                    <rect x={x} y={y} width={w - 6} height="28" rx="4" className="fill-carbon stroke-lime" strokeWidth="1.5" />
                    <text x={x + (w - 6) / 2} y={y + 18} textAnchor="middle" fontSize="12" className={`${T} fill-paper`}>
                      {l.size}
                    </text>
                  </>
                );
                return (
                  <g key={j}>
                    <Animated still={box}>
                      <g>
                        <animate attributeName="opacity" values="0;0;1;1" keyTimes={`0;${(row / levels.length) * 0.6};${(row / levels.length) * 0.6 + 0.1};1`} dur="6s" repeatCount="indefinite" />
                        {box}
                      </g>
                    </Animated>
                  </g>
                );
              })}
              <text x="490" y={y + 18} textAnchor="end" fontSize="12" className={`${T} fill-ice`}>
                {l.jobs} × {l.each} = {l.jobs * l.each}
              </text>
            </g>
          );
        })}
        <text x="490" y={H - 6} textAnchor="end" fontSize="13" className={`${T} fill-lime`}>
          total {total}
        </text>
      </svg>
    </Figure>
  );
}

/* ---------- Tiles ---------- */

/**
 * Euclid's algorithm as tiling: fills a w by h floor with the largest squares that fit, then fills the
 * strip left over, and so on. Each size of square is one round. upto shows only the first rounds,
 * for a Stepper. Without upto the rounds appear one after another, repeatedly. Use w >= h.
 */
export function Tiles({ w, h, upto, title, caption }: { w: number; h: number; upto?: number; title?: string; caption?: string }) {
  const squares: { x: number; y: number; side: number; round: number }[] = [];
  let [x, y, W, H, round, last] = [0, 0, w, h, -1, 0];
  while (W > 0 && H > 0) {
    const side = Math.min(W, H);
    if (side !== last) [round, last] = [round + 1, side];
    squares.push({ x, y, side, round });
    if (W >= H) [x, W] = [x + side, W - side];
    else [y, H] = [y + side, H - side];
  }
  const rounds = round + 1;
  const k = 480 / w;
  const fills = ["fill-lime", "fill-ice", "fill-paper", "fill-slate"];
  const draw = (n: number) =>
    squares
      .filter((s) => s.round === n)
      .map((s) => (
        <g key={`${s.x}-${s.y}`}>
          <rect x={10 + s.x * k + 1} y={10 + s.y * k + 1} width={s.side * k - 2} height={s.side * k - 2} rx="2" className={fills[n % fills.length]} />
          {s.side * k > 26 && (
            <text x={10 + (s.x + s.side / 2) * k} y={10 + (s.y + s.side / 2) * k + 4} textAnchor="middle" fontSize="13" className={`${T} fill-ink`}>
              {s.side}
            </text>
          )}
        </g>
      ));
  const shown = Array.from({ length: Math.min(upto ?? rounds, rounds) }, (_, n) => n);
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 500 ${h * k + 20}`} className="mx-auto w-full max-w-2xl" role="img" aria-label={`A ${w} by ${h} floor filled with squares of side ${[...new Set(squares.map((s) => s.side))].join(", ")}`}>
        <rect x="10" y="10" width={w * k} height={h * k} className="fill-carbon stroke-slate" />
        {upto !== undefined ? (
          shown.map((n) => <g key={n}>{draw(n)}</g>)
        ) : (
          <Animated still={shown.map((n) => <g key={n}>{draw(n)}</g>)}>
            {shown.map((n) => (
              <g key={n}>
                <animate attributeName="opacity" values="0;0;1;1" keyTimes={`0;${(n / rounds) * 0.7};${(n / rounds) * 0.7 + 0.08};1`} dur="7s" repeatCount="indefinite" />
                {draw(n)}
              </g>
            ))}
          </Animated>
        )}
      </svg>
    </Figure>
  );
}

/* ---------- Darts ---------- */

/** Seeded, so the server draws the same dots every time. */
function dartPoints(n: number) {
  const points: { x: number; y: number; inside: boolean }[] = [];
  let state = 7;
  const next = () => (state = (state * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const x = next();
    const y = next();
    points.push({ x, y, inside: x * x + y * y <= 1 });
  }
  return points;
}

/**
 * Estimating pi by chance: n random points in a square, those inside the quarter circle lit. The points
 * are the same on every load, and a larger n keeps the smaller one's points. The count and the
 * estimate under the picture are worked out from the dots drawn. Keep n at 2000 or fewer.
 */
export function Darts({ n, title, caption }: { n: number; title?: string; caption?: string }) {
  const points = dartPoints(n);
  const inside = points.filter((p) => p.inside).length;
  const side = 260;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 500 310" className="mx-auto w-full max-w-xl" role="img" aria-label={`${inside} of ${n} points fell inside the quarter circle`}>
        <rect x="120" y="10" width={side} height={side} className="fill-carbon stroke-slate" />
        <path d={`M 120 10 A ${side} ${side} 0 0 1 ${120 + side} ${10 + side}`} className="fill-none stroke-paper" strokeWidth="1.5" />
        {points.map((p, i) => (
          <circle key={i} cx={120 + p.x * side} cy={10 + side - p.y * side} r={n > 500 ? 1.6 : 2.6} className={p.inside ? "fill-lime" : "fill-ice"} />
        ))}
        <text x="250" y="296" textAnchor="middle" fontSize="13" className={`${T} fill-paper`}>
          {inside} of {n} inside, so pi is about 4 × {inside} ÷ {n} = {((4 * inside) / n).toFixed(3)}
        </text>
      </svg>
    </Figure>
  );
}
