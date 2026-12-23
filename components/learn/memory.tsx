import { Figure } from "./visuals";

type Slot = { addr?: string; name?: string; value: string | number };

/**
 * Memory as a row of slots, with arrows for pointers. Each slot has a value, and optionally an address
 * and the variable name. arrows are [from, to] slot indexes: the arrow leaves the pointer slot and lands on
 * the slot it points to. hot lights slots. Keep to eight slots or fewer. Plain SVG, no scripts.
 */
export function Memory({
  slots,
  arrows = [],
  hot = [],
  title,
  caption,
}: {
  slots: Slot[];
  arrows?: [number, number][];
  hot?: number[];
  title?: string;
  caption?: string;
}) {
  const w = 84;
  const gap = 10;
  const top = 18 + (arrows.length ? 46 : 0);
  const width = slots.length * (w + gap) - gap + 8;
  const x = (i: number) => 4 + i * (w + gap);
  const height = top + 92;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto w-full max-w-3xl font-mono" style={{ maxWidth: width * 1.25 }} role="img" aria-label="Memory slots with arrows for pointers">
        <defs>
          <marker id="mem-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-lime" />
          </marker>
        </defs>
        {arrows.map(([from, to], k) => {
          const x1 = x(from) + w / 2;
          const x2 = x(to) + w / 2;
          const lift = 14 + Math.min(Math.abs(to - from), 4) * 9;
          const y = top;
          const self = from === to;
          return (
            <path
              key={k}
              d={self ? `M${x1 - 10} ${y} C ${x1 - 30} ${y - 40}, ${x1 + 30} ${y - 40}, ${x1 + 10} ${y - 2}` : `M${x1} ${y} C ${x1} ${y - lift - 20}, ${x2} ${y - lift - 20}, ${x2} ${y - 3}`}
              className="fill-none stroke-lime"
              strokeWidth="2"
              markerEnd="url(#mem-arrow)"
            />
          );
        })}
        {slots.map((s, i) => (
          <g key={i}>
            <rect x={x(i)} y={top} width={w} height="46" className={`fill-ink ${hot.includes(i) ? "stroke-lime" : "stroke-graphite"}`} strokeWidth="2" />
            <text x={x(i) + w / 2} y={top + 29} textAnchor="middle" fontSize="14" className="fill-paper">
              {s.value}
            </text>
            {s.addr && (
              <text x={x(i) + w / 2} y={top + 63} textAnchor="middle" fontSize="11" className="fill-slate">
                {s.addr}
              </text>
            )}
            {s.name && (
              <text x={x(i) + w / 2} y={top + 82} textAnchor="middle" fontSize="12" className="fill-ice">
                {s.name}
              </text>
            )}
          </g>
        ))}
      </svg>
    </Figure>
  );
}
