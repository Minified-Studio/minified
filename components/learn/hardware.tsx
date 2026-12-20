/*
 * Hardware and device illustrations for lessons. Plain SVG, no scripts: the motion is SVG animation (SMIL),
 * so it works in server components and is hidden for people who ask for reduced motion (.mn-anim in globals.css).
 * Colours are brand classes: lime = the part to look at, ice = data moving, graphite/slate = the rest.
 */
import { Figure } from "./visuals";

type Common = { title?: string; caption?: string };

const T = "font-mono";

/** Little squares of data that travel along a path. reverse sends them the other way. */
function Packets({ path, n = 2, dur = 2, reverse = false }: { path: string; n?: number; dur?: number; reverse?: boolean }) {
  return (
    <g className="mn-anim">
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} width="7" height="7" x="-3.5" y="-3.5" className="fill-ice">
          <animateMotion
            path={path}
            dur={`${dur}s`}
            begin={`${(i * dur) / n}s`}
            repeatCount="indefinite"
            {...(reverse ? { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" } : {})}
          />
        </rect>
      ))}
    </g>
  );
}

/* ---------- CPU ---------- */

/** A processor in its package: pins, a die with a grid of cores. active lists the cores (0-based, row by row) that are working. */
export function Cpu({
  cores = 2,
  active = [0],
  label = "CPU",
  title,
  caption,
}: Common & { cores?: number; active?: number[]; label?: string }) {
  const n = Math.min(Math.max(cores, 1), 4);
  const die = 108;
  const gap = 6;
  const cell = (die - gap * (n + 1)) / n;
  const pins = Array.from({ length: 10 }, (_, i) => 44 + i * 16);
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-xs" role="img" aria-label={label}>
        {pins.map((p) => (
          <g key={p} className="stroke-slate" strokeWidth="2">
            <line x1={p} y1="14" x2={p} y2="34" />
            <line x1={p} y1="206" x2={p} y2="226" />
            <line x1="14" y1={p} x2="34" y2={p} />
            <line x1="206" y1={p} x2="226" y2={p} />
          </g>
        ))}
        <rect x="34" y="34" width="172" height="172" rx="8" className="fill-carbon stroke-slate" strokeWidth="2" />
        <rect x="66" y="66" width={die + 12} height={die + 12} rx="4" className="fill-ink stroke-graphite" strokeWidth="2" />
        {Array.from({ length: n * n }, (_, i) => {
          const x = 72 + gap + (i % n) * (cell + gap);
          const y = 72 + gap + Math.floor(i / n) * (cell + gap);
          const on = active.includes(i);
          return (
            <g key={i}>
              <rect x={x} y={y} width={cell} height={cell} rx="3" className="fill-graphite" />
              {on && (
                <rect x={x} y={y} width={cell} height={cell} rx="3" className="fill-lime">
                  <animate attributeName="opacity" values="0.15;1;0.15" dur="1.6s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
                </rect>
              )}
              <text x={x + cell / 2} y={y + cell / 2 + 3} textAnchor="middle" className={`${T} ${on ? "fill-ink" : "fill-slate"}`} fontSize="9">
                core {i + 1}
              </text>
            </g>
          );
        })}
        <text x="120" y="190" textAnchor="middle" className={`${T} fill-slate`} fontSize="11">{label}</text>
      </svg>
    </Figure>
  );
}

/* ---------- RAM ---------- */

/** A memory stick. hot lists the chips (0-based) being read or written right now. */
export function Ram({
  chips = 8,
  hot = [],
  label = "RAM",
  title,
  caption,
}: Common & { chips?: number; hot?: number[]; label?: string }) {
  const n = Math.min(Math.max(chips, 2), 8);
  const w = 360 / n;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 400 130" className="mx-auto w-full max-w-lg" role="img" aria-label={label}>
        <rect x="10" y="14" width="380" height="84" rx="4" className="fill-carbon stroke-slate" strokeWidth="2" />
        {Array.from({ length: n }, (_, i) => (
          <g key={i}>
            <rect x={20 + i * w} y="28" width={w - 8} height="40" rx="3" className="fill-ink stroke-graphite" strokeWidth="2" />
            {hot.includes(i) && (
              <rect x={20 + i * w} y="28" width={w - 8} height="40" rx="3" className="fill-lime">
                <animate attributeName="opacity" values="0.1;0.9;0.1" dur="1.4s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
              </rect>
            )}
          </g>
        ))}
        {Array.from({ length: 40 }, (_, i) => (
          <rect key={i} x={16 + i * 9.2} y="98" width="5" height="20" className="fill-paper" opacity="0.7" />
        ))}
        <rect x="190" y="96" width="16" height="24" className="fill-ink" />
        <text x="200" y="88" textAnchor="middle" className={`${T} fill-slate`} fontSize="11">{label}</text>
      </svg>
    </Figure>
  );
}

/* ---------- GPU ---------- */

/** A graphics card: two spinning fans, a heatsink, the PCIe edge. busy makes the fans spin faster. */
export function Gpu({
  busy = false,
  label = "GPU",
  title,
  caption,
}: Common & { busy?: boolean; label?: string }) {
  const spin = busy ? "0.7s" : "2.4s";
  const fan = (cx: number) => (
    <g>
      <circle cx={cx} cy="82" r="36" className="fill-ink stroke-slate" strokeWidth="2" />
      <g>
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={`M${cx} 82 q10 -18 0 -30 q-14 12 0 30`} transform={`rotate(${a} ${cx} 82)`} className="fill-graphite stroke-slate" strokeWidth="1" />
        ))}
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} 82`} to={`360 ${cx} 82`} dur={spin} repeatCount="indefinite" />
      </g>
      <circle cx={cx} cy="82" r="6" className="fill-lime" />
    </g>
  );
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 420 180" className="mx-auto w-full max-w-xl" role="img" aria-label={label}>
        <rect x="10" y="20" width="400" height="124" rx="8" className="fill-carbon stroke-slate" strokeWidth="2" />
        {Array.from({ length: 18 }, (_, i) => (
          <line key={i} x1={210 + i * 11} y1="28" x2={210 + i * 11} y2="136" className="stroke-graphite" strokeWidth="3" />
        ))}
        {fan(78)}
        {fan(158)}
        <rect x="320" y="38" width="60" height="22" rx="3" className="fill-ink stroke-lime" strokeWidth="2" />
        <text x="350" y="53" textAnchor="middle" className={`${T} fill-lime`} fontSize="11">{label}</text>
        <rect x="30" y="144" width="150" height="12" className="fill-paper" opacity="0.7" />
        <rect x="190" y="144" width="60" height="12" className="fill-paper" opacity="0.7" />
        <text x="30" y="172" className={`${T} fill-slate`} fontSize="10">PCIe slot edge</text>
      </svg>
    </Figure>
  );
}

/* ---------- SSD ---------- */

/** A solid-state drive: flash chips, a controller, and an activity light that blinks while it works. */
export function Ssd({ label = "SSD", title, caption }: Common & { label?: string }) {
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 340 130" className="mx-auto w-full max-w-md" role="img" aria-label={label}>
        <rect x="10" y="14" width="300" height="90" rx="6" className="fill-carbon stroke-slate" strokeWidth="2" />
        <rect x="310" y="40" width="22" height="38" className="fill-paper" opacity="0.7" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={26 + i * 62} y="34" width="52" height="38" rx="3" className="fill-ink stroke-graphite" strokeWidth="2" />
            <text x={52 + i * 62} y="57" textAnchor="middle" className={`${T} fill-slate`} fontSize="9">flash</text>
          </g>
        ))}
        <rect x="214" y="34" width="52" height="38" rx="3" className="fill-ink stroke-ice" strokeWidth="2" />
        <text x="240" y="57" textAnchor="middle" className={`${T} fill-ice`} fontSize="9">controller</text>
        <circle cx="284" cy="88" r="5" className="fill-lime">
          <animate attributeName="opacity" values="1;0.1;1" dur="0.9s" repeatCount="indefinite" />
        </circle>
        <text x="26" y="94" className={`${T} fill-slate`} fontSize="11">{label}: no moving parts</text>
      </svg>
    </Figure>
  );
}

/* ---------- Machine (motherboard) ---------- */

type Part = "cpu" | "ram" | "gpu" | "storage";
const NODES: Record<Part, { x: number; y: number; w: number; h: number; name: string }> = {
  cpu: { x: 190, y: 80, w: 110, h: 110, name: "CPU" },
  ram: { x: 350, y: 50, w: 100, h: 150, name: "RAM" },
  gpu: { x: 40, y: 232, w: 230, h: 52, name: "GPU" },
  storage: { x: 340, y: 232, w: 130, h: 52, name: "Storage" },
};
const LINKS: Record<string, string> = {
  "cpu-ram": "M300 135 H350",
  "cpu-gpu": "M245 190 V232",
  "cpu-storage": "M290 190 V258 H340",
  "ram-storage": "M400 200 V232",
};

/**
 * The inside of a computer, simplified. focus lights one part ("cpu", "ram", "gpu" or "storage").
 * flow animates data between parts, written "from:to", for example ["storage:ram", "ram:cpu"].
 * Links that exist: cpu-ram, cpu-gpu, cpu-storage, ram-storage (either direction).
 */
export function Machine({ focus, flow = [], title, caption }: Common & { focus?: Part; flow?: string[] }) {
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox="0 0 500 310" className="mx-auto w-full max-w-2xl" role="img" aria-label="Inside a computer">
        <rect x="10" y="10" width="480" height="290" rx="10" className="fill-carbon stroke-graphite" strokeWidth="2" />
        {Object.values(LINKS).map((d) => (
          <path key={d} d={d} className="fill-none stroke-graphite" strokeWidth="4" />
        ))}
        {(Object.keys(NODES) as Part[]).map((k) => {
          const n = NODES[k];
          const on = focus === k;
          return (
            <g key={k}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="6" className={`fill-ink ${on ? "stroke-lime" : "stroke-slate"}`} strokeWidth={on ? 3 : 2} />
              {k === "cpu" &&
                [0, 1, 2, 3].map((i) => (
                  <rect key={i} x={n.x + 14 + (i % 2) * 46} y={n.y + 14 + Math.floor(i / 2) * 46} width="36" height="36" rx="3" className={on ? "fill-lime" : "fill-graphite"}>
                    {on && <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin={`${i * 0.3}s`} repeatCount="indefinite" />}
                  </rect>
                ))}
              {k === "ram" &&
                [0, 1, 2].map((i) => (
                  <rect key={i} x={n.x + 12 + i * 28} y={n.y + 12} width="18" height={n.h - 48} rx="2" className={on ? "fill-lime" : "fill-graphite"}>
                    {on && <animate attributeName="opacity" values="0.3;1;0.3" dur="1.4s" begin={`${i * 0.25}s`} repeatCount="indefinite" />}
                  </rect>
                ))}
              {k === "gpu" &&
                [60, 130].map((cx) => (
                  <circle key={cx} cx={cx} cy={n.y + 22} r="14" className={on ? "fill-lime" : "fill-graphite"} />
                ))}
              {k === "storage" && <circle cx={n.x + n.w - 14} cy={n.y + 14} r="4" className={on ? "fill-lime" : "fill-slate"} />}
              <text
                x={n.x + n.w / 2}
                y={k === "cpu" || k === "ram" ? n.y + n.h - 10 : n.y + n.h - 8}
                textAnchor="middle"
                className={`${T} ${on ? "fill-lime" : "fill-slate"}`}
                fontSize="12"
              >
                {n.name}
              </text>
            </g>
          );
        })}
        {flow.map((f) => {
          const [a, b] = f.split(":");
          const fwd = LINKS[`${a}-${b}`];
          const path = fwd ?? LINKS[`${b}-${a}`];
          return path ? <Packets key={f} path={path} n={3} dur={1.8} reverse={!fwd} /> : null;
        })}
      </svg>
    </Figure>
  );
}

/* ---------- Network path ---------- */

type Dev = "laptop" | "router" | "cloud" | "server" | "phone";

function Icon({ kind, x, hot }: { kind: Dev; x: number; hot: boolean }) {
  const s = hot ? "stroke-lime" : "stroke-slate";
  const f = "fill-ink";
  switch (kind) {
    case "laptop":
      return (
        <g transform={`translate(${x - 30} 40)`}>
          <rect x="6" y="0" width="48" height="32" rx="3" className={`${f} ${s}`} strokeWidth="2" />
          <rect x="0" y="34" width="60" height="6" rx="2" className={`fill-graphite ${s}`} strokeWidth="1" />
        </g>
      );
    case "router":
      return (
        <g transform={`translate(${x - 30} 40)`}>
          <rect x="0" y="16" width="60" height="22" rx="3" className={`${f} ${s}`} strokeWidth="2" />
          <line x1="12" y1="16" x2="6" y2="0" className={s} strokeWidth="2" />
          <line x1="48" y1="16" x2="54" y2="0" className={s} strokeWidth="2" />
          {[18, 30, 42].map((cx, i) => (
            <circle key={cx} cx={cx} cy="27" r="2.5" className="fill-lime">
              <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      );
    case "cloud":
      return (
        <g transform={`translate(${x - 36} 34)`}>
          <path d="M18 44 q-16 0 -16 -14 q0 -12 14 -13 q4 -16 22 -14 q14 2 16 14 q16 0 16 14 q0 13 -16 13 z" className={`${f} ${s}`} strokeWidth="2" />
        </g>
      );
    case "server":
      return (
        <g transform={`translate(${x - 28} 30)`}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="0" y={i * 17} width="56" height="14" rx="2" className={`${f} ${s}`} strokeWidth="2" />
              <circle cx="46" cy={i * 17 + 7} r="2.5" className="fill-lime">
                <animate attributeName="opacity" values="1;0.2;1" dur="1.1s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              </circle>
            </g>
          ))}
        </g>
      );
    default:
      return (
        <g transform={`translate(${x - 14} 32)`}>
          <rect x="0" y="0" width="28" height="52" rx="5" className={`${f} ${s}`} strokeWidth="2" />
          <circle cx="14" cy="45" r="2" className="fill-slate" />
        </g>
      );
  }
}

/**
 * Devices in a row with packets travelling between them. Each device has a kind
 * ("laptop", "router", "cloud", "server", "phone") and a label. hot lights one device.
 * both sends packets each way, like a request and its reply.
 */
export function NetworkPath({
  devices,
  hot,
  both = false,
  title,
  caption,
}: Common & { devices: { kind: Dev; label: string }[]; hot?: number; both?: boolean }) {
  const n = devices.length;
  const W = 560;
  const xs = devices.map((_, i) => 60 + (i * (W - 120)) / Math.max(n - 1, 1));
  const line = `M${xs[0]} 66 H${xs[n - 1]}`;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} 150`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A network path">
        <path d={line} className="fill-none stroke-graphite" strokeWidth="3" strokeDasharray="6 6" />
        {devices.map((d, i) => (
          <g key={d.label + i}>
            <Icon kind={d.kind} x={xs[i]} hot={hot === i} />
            <text x={xs[i]} y="122" textAnchor="middle" className={`${T} ${hot === i ? "fill-lime" : "fill-slate"}`} fontSize="12">{d.label}</text>
          </g>
        ))}
        <Packets path={line} n={4} dur={4} />
        {both && <Packets path={line} n={3} dur={4} reverse />}
      </svg>
    </Figure>
  );
}

/* ---------- Terminal ---------- */

/** A terminal window that plays its lines one after another and loops. kind: cmd (typed, gets a $), out (printed), ok (lime). */
export function Terminal({
  lines,
  title,
  caption,
}: Common & { lines: { text: string; kind?: "cmd" | "out" | "ok" }[] }) {
  const step = 1.1;
  const total = lines.length * step + 3;
  const h = 44 + lines.length * 22 + 14;
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 520 ${h}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="A terminal">
        <rect x="4" y="4" width="512" height={h - 8} rx="8" className="fill-ink stroke-graphite" strokeWidth="2" />
        <rect x="4" y="4" width="512" height="28" rx="8" className="fill-carbon" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={22 + i * 16} cy="18" r="4" className={i === 0 ? "fill-lime" : "fill-graphite"} />
        ))}
        {lines.map((l, i) => {
          const s = (i * step) / total;
          const e = Math.min(s + 0.05, 0.9);
          const kind = l.kind ?? "cmd";
          return (
            <text key={i} x="20" y={58 + i * 22} className={`${T} ${kind === "ok" ? "fill-lime" : kind === "out" ? "fill-slate" : "fill-paper"}`} fontSize="14" opacity="0">
              {kind === "cmd" ? "$ " : ""}
              {l.text}
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes={`0;${s};${e};0.92;1`} dur={`${total}s`} repeatCount="indefinite" />
            </text>
          );
        })}
      </svg>
    </Figure>
  );
}
