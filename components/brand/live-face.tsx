"use client";

import { useEffect, useRef } from "react";
import type { Expression } from "./brace-buddy";

/*
 * The mascot's face, alive. Every expression is the same eight parts (two brows, two eyes, a mouth,
 * two tears and a sweat drop) and every part is the same kind of shape with different numbers, so any
 * expression can reshape into any other. Only the face moves, never the braces.
 */

export type LiveExpression = Expression | "joy" | "sweat" | "smirk" | "raised";

/** Two curves that close: start, two controls, end, two controls back; then fill and opacity. */
type Shape = number[];
/** In order: left brow, right brow, left eye, right eye, mouth, left tear, right tear, sweat drop. */
type Face = Shape[];

const line = (x0: number, y0: number, x1: number, y1: number, opacity = 1): Shape => {
  const at = (t: number) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
  return [x0, y0, ...at(1 / 3), ...at(2 / 3), x1, y1, ...at(2 / 3), ...at(1 / 3), 0, opacity];
};
/** A round eye. fill 1 = solid, 0 = a ring. */
const round = (cx: number, cy: number, r = 2.5, fill = 1): Shape => {
  const k = r * 1.33;
  return [cx - r, cy, cx - r, cy - k, cx + r, cy - k, cx + r, cy, cx + r, cy + k, cx - r, cy + k, fill, 1];
};
/** An arch: the closed, laughing eye. A negative rise curves it downwards. */
const arch = (cx: number, cy: number, half = 5, rise = 5): Shape => {
  const [a, b, y] = [cx - half, cx + half, cy - rise * 1.33];
  return [a, cy, a + 2, y, b - 2, y, b, cy, b - 2, y, a + 2, y, 0, 1];
};
const drop = (x: number, y: number, opacity = 1): Shape =>
  [x, y, x + 3, y + 4, x + 5, y + 10, x, y + 10, x - 5, y + 10, x - 3, y + 4, 1, opacity];

const noBrows = [line(43, 39, 52, 39, 0), line(61, 39, 70, 39, 0)];
const noDrops = [drop(40, 47, 0), drop(73, 47, 0), drop(77, 24, 0)];
const eyes = [round(47.5, 45), round(65.5, 45)];

const faces: Record<LiveExpression, Face> = {
  deadpan: [...noBrows, ...eyes, line(48, 61, 65, 61), ...noDrops],
  skeptical: [line(43, 38, 51, 35), line(61, 39, 70, 39), round(47.5, 46), line(61, 46, 70, 46), line(49, 63, 64, 59), ...noDrops],
  panic: [
    line(43, 35, 52, 33), line(61, 33, 70, 35), round(47.5, 46, 3.5, 0), round(65.5, 46, 3.5, 0),
    [53, 62, 53.5, 57, 59.5, 57, 60, 62, 59.5, 67, 53.5, 67, 1, 1], ...noDrops,
  ],
  done: [...noBrows, line(43, 45, 52, 45), line(61, 45, 70, 45), line(48, 61, 65, 61), ...noDrops],
  pleased: [...noBrows, round(47.5, 44), round(65.5, 44), [49, 58, 54, 66, 59, 66, 64, 58, 59, 66, 54, 66, 0, 1], ...noDrops],
  /* Face with tears of joy */
  joy: [
    line(42, 35, 51, 33), line(62, 33, 71, 35), arch(47.5, 46), arch(65.5, 46),
    [44, 55, 52, 56, 61, 56, 69, 55, 67, 75, 46, 75, 1, 1],
    drop(39, 46), drop(74, 46), drop(77, 24, 0),
  ],
  /* Grinning face with sweat */
  sweat: [
    ...noBrows, arch(47.5, 46), arch(65.5, 46),
    [47, 57, 53, 58, 60, 58, 66, 57, 64, 70, 49, 70, 1, 1],
    drop(40, 47, 0), drop(73, 47, 0), drop(78, 27),
  ],
  /* Smirking face: heavy lids, eyes to one side, one corner up */
  smirk: [
    line(43, 39, 52, 39), line(61, 37, 70, 36),
    [46, 45, 46, 45, 54, 45, 54, 45, 54, 51, 46, 51, 1, 1], [64, 45, 64, 45, 72, 45, 72, 45, 72, 51, 64, 51, 1, 1],
    [49, 62, 55, 65, 61, 63, 66, 56, 61, 63, 55, 65, 0, 1], ...noDrops,
  ],
  /* Face with one raised eyebrow */
  raised: [
    line(43, 40, 52, 40), [61, 35, 63, 29, 69, 29, 72, 33, 69, 29, 63, 29, 0, 1],
    round(47.5, 47), round(65.5, 45, 3), line(50, 62, 63, 62), ...noDrops,
  ],
};

/** Where a settled face is nudged to: sideways, down, and how far the drops have slid. */
type Nudge = [dx: number, dy: number, drip: number];

/** The little movement each mood makes once it has arrived. t runs from 0 to 1. */
const gestures: Record<LiveExpression, { ms: number; move: (t: number) => Nudge }> = {
  deadpan: { ms: 1, move: () => [0, 0, 0] },
  pleased: { ms: 900, move: (t) => [0, -Math.abs(Math.sin(t * Math.PI * 2)) * 4 * (1 - t), 0] },
  panic: { ms: 800, move: (t) => [Math.sin(t * Math.PI * 14) * 2 * (1 - t), 0, 0] },
  skeptical: { ms: 2200, move: (t) => [Math.sin(t * Math.PI) * 3.5, 0, 0] },
  done: { ms: 2600, move: (t) => [0, Math.sin(t * Math.PI) * 3, 0] },
  joy: { ms: 2200, move: (t) => [0, -Math.abs(Math.sin(t * Math.PI * 8)) * 2.5, ((t * 3) % 1) * 7] },
  sweat: { ms: 2000, move: (t) => [Math.sin(t * Math.PI * 2) * 1.5, 0, Math.sin(t * Math.PI) * 8] },
  smirk: { ms: 2400, move: (t) => [Math.sin(t * Math.PI) * 3, -Math.sin(t * Math.PI) * 1.5, 0] },
  raised: { ms: 1600, move: (t) => [0, -Math.sin(t * Math.PI) * 3, 0] },
};

const MORPH_MS = 900;
const BLINK_MS = 180;
const HOLD_MS: [number, number] = [7000, 11000];

const between = (min: number, max: number) => min + Math.random() * (max - min);
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const blend = (a: Face, b: Face, t: number): Face =>
  a.map((shape, i) => shape.map((v, j) => v + (b[i][j] - v) * t));

const pathOf = (s: Shape) =>
  `M${s[0]} ${s[1]}C${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]} ${s[7]}C${s[8]} ${s[9]} ${s[10]} ${s[11]} ${s[0]} ${s[1]}Z`;

/** Squash a shape towards its own middle line: 1 = open, 0 = shut. */
const lid = (s: Shape, open: number) => {
  const mid = (s[1] + s[7]) / 2;
  return s.map((v, i) => (i < 12 && i % 2 === 1 ? mid + (v - mid) * open : v));
};

const isEye = (i: number) => i === 2 || i === 3;
const isDrop = (i: number) => i >= 5;

function paint(g: SVGGElement, face: Face, lids: number, [dx, dy, drip]: Nudge) {
  g.setAttribute("transform", `translate(${dx} ${dy})`);
  face.forEach((shape, i) => {
    const el = g.children[i];
    el.setAttribute("d", pathOf(isEye(i) ? lid(shape, lids) : shape));
    el.setAttribute("fill-opacity", String(shape[12]));
    el.setAttribute("opacity", String(shape[13]));
    if (isDrop(i)) el.setAttribute("transform", `translate(0 ${drip})`);
  });
}

export function LiveFace() {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    const names = Object.keys(faces) as LiveExpression[];
    const another = (not?: LiveExpression) => {
      const rest = names.filter((n) => n !== not);
      return rest[Math.floor(Math.random() * rest.length)];
    };
    let name = another();
    let frame = 0;
    let holdTimer = 0;
    let blinkTimer = 0;
    let busy = false;

    const show = () => {
      g.dataset.expression = name;
      g.dataset.ready = "";
    };
    paint(g, faces[name], 1, [0, 0, 0]);
    show();

    /* A random face on every load is not motion, but nothing after this should move. */
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animate = (ms: number, draw: (t: number) => void, done: () => void) => {
      let start: number | undefined;
      busy = true;
      const step = (now: number) => {
        start ??= now;
        const t = Math.min((now - start) / ms, 1);
        draw(t);
        if (t < 1) frame = requestAnimationFrame(step);
        else {
          busy = false;
          done();
        }
      };
      frame = requestAnimationFrame(step);
    };

    const change = () => {
      if (busy) {
        holdTimer = window.setTimeout(change, 300);
        return;
      }
      const from = faces[name];
      name = another(name);
      const to = faces[name];
      show();
      animate(
        MORPH_MS,
        // The eyes close halfway through, the way a real change of mood hides behind a blink.
        (t) => paint(g, blend(from, to, ease(t)), 1 - Math.sin(t * Math.PI) ** 4, [0, 0, 0]),
        () => {
          const gesture = gestures[name];
          animate(gesture.ms, (t) => paint(g, to, 1, gesture.move(t)), () => {
            paint(g, to, 1, [0, 0, 0]);
            holdTimer = window.setTimeout(change, between(...HOLD_MS));
          });
        },
      );
    };

    const blink = () => {
      if (!busy) animate(BLINK_MS, (t) => paint(g, faces[name], 1 - Math.sin(t * Math.PI), [0, 0, 0]), () => {});
      blinkTimer = window.setTimeout(blink, between(2500, 5500));
    };

    holdTimer = window.setTimeout(change, between(...HOLD_MS));
    blinkTimer = window.setTimeout(blink, between(1500, 3500));

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(holdTimer);
      clearTimeout(blinkTimer);
    };
  }, []);

  /* Server output is the deadpan face. CSS hides it until the random one is painted, so it never flashes. */
  return (
    <g ref={ref} className="mn-live-face text-paper" stroke="currentColor" strokeWidth="3" fill="currentColor">
      {faces.deadpan.map((shape, i) => (
        <path
          key={i}
          d={pathOf(shape)}
          fillOpacity={shape[12]}
          opacity={shape[13]}
          className={isDrop(i) ? "text-ice" : undefined}
          style={isDrop(i) ? { stroke: "currentColor", fill: "currentColor", strokeWidth: 1.5 } : undefined}
        />
      ))}
    </g>
  );
}
