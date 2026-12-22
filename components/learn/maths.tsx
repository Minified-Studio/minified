import { Figure } from "./visuals";

/*
 * Maths illustrations for lessons. Plain SVG, no scripts, so they render on the server.
 * Colours follow the brand: lime = the part to look at, ice = secondary, graphite/slate = the rest.
 */

type Region = "a" | "b" | "both" | "either" | "aOnly" | "bOnly" | "none";

/**
 * Two overlapping sets. a and b are the names. aOnly, both and bOnly list what to write in each region.
 * show lights one region: a, b, both (intersection), either (union), aOnly, bOnly (differences).
 */
export function Venn({
  a = "A",
  b = "B",
  aOnly = [],
  both = [],
  bOnly = [],
  show = "none",
  title,
  caption,
}: {
  a?: string;
  b?: string;
  aOnly?: (string | number)[];
  both?: (string | number)[];
  bOnly?: (string | number)[];
  show?: Region;
  title?: string;
  caption?: string;
}) {
  const id = `venn-${show}`;
  const A = { cx: 190, cy: 120, r: 90 };
  const B = { cx: 310, cy: 120, r: 90 };
  const fill = "fill-lime opacity-25";
  const list = (items: (string | number)[], x: number) =>
    items.map((v, i) => (
      <text key={i} x={x} y={120 + (i - (items.length - 1) / 2) * 20 + 5} textAnchor="middle" fontSize="14" className="fill-paper font-mono">
        {v}
      </text>
    ));
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 500 250" className="mx-auto w-full max-w-md" role="img" aria-label={`Venn diagram of ${a} and ${b}`}>
        <defs>
          <clipPath id={`${id}-a`}>
            <circle {...A} />
          </clipPath>
          <mask id={`${id}-mb`}>
            <rect width="500" height="250" fill="white" />
            <circle {...B} fill="black" />
          </mask>
          <mask id={`${id}-ma`}>
            <rect width="500" height="250" fill="white" />
            <circle {...A} fill="black" />
          </mask>
        </defs>
        {(show === "a" || show === "either") && <circle {...A} className={fill} />}
        {(show === "b" || show === "either") && <circle {...B} className={fill} />}
        {show === "both" && <circle {...B} clipPath={`url(#${id}-a)`} className={fill} />}
        {show === "aOnly" && <circle {...A} mask={`url(#${id}-mb)`} className={fill} />}
        {show === "bOnly" && <circle {...B} mask={`url(#${id}-ma)`} className={fill} />}
        <circle {...A} className="fill-none stroke-ice" strokeWidth="2" />
        <circle {...B} className="fill-none stroke-ice" strokeWidth="2" />
        <text x="120" y="24" textAnchor="middle" fontSize="15" className="fill-ice font-mono">{a}</text>
        <text x="380" y="24" textAnchor="middle" fontSize="15" className="fill-ice font-mono">{b}</text>
        {list(aOnly, 145)}
        {list(both, 250)}
        {list(bOnly, 355)}
      </svg>
    </Figure>
  );
}

/**
 * A clock face for modular arithmetic: n positions, numbered 0 to n-1 clockwise from the top.
 * hot lights positions. at points the hand at one position.
 */
export function Clock({
  n,
  hot = [],
  at,
  title,
  caption,
}: {
  n: number;
  hot?: number[];
  at?: number;
  title?: string;
  caption?: string;
}) {
  const cx = 150;
  const cy = 150;
  const r = 110;
  const pos = (i: number, rad = r) => {
    const t = (i / n) * 2 * Math.PI - Math.PI / 2;
    return [cx + rad * Math.cos(t), cy + rad * Math.sin(t)] as const;
  };
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-xs" role="img" aria-label={`A clock with ${n} positions`}>
        <circle cx={cx} cy={cy} r={r + 22} className="fill-ink stroke-graphite" strokeWidth="2" />
        {at !== undefined && (() => {
          const [x, y] = pos(at, r - 22);
          return <line x1={cx} y1={cy} x2={x} y2={y} className="stroke-lime" strokeWidth="3" strokeLinecap="round" />;
        })()}
        <circle cx={cx} cy={cy} r="5" className="fill-lime" />
        {Array.from({ length: n }, (_, i) => {
          const [x, y] = pos(i);
          const on = hot.includes(i) || at === i;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="14" className={`fill-carbon ${on ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="2" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="13" className={`font-mono ${on ? "fill-lime" : "fill-paper"}`}>
                {i}
              </text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}
