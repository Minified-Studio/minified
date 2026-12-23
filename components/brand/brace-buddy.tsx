import { LiveFace } from "./live-face";

export type Expression = "deadpan" | "skeptical" | "panic" | "done" | "pleased";

/* Face parts stay separate from the braces so expressions can be swapped. */
const faces: Record<Expression, React.ReactNode> = {
  deadpan: (
    <>
      <circle cx="47.5" cy="45" r="4" fill="currentColor" stroke="none" />
      <circle cx="65.5" cy="45" r="4" fill="currentColor" stroke="none" />
      <path d="M48 61H65" />
    </>
  ),
  skeptical: (
    <>
      <path d="M43 38L51 35M61 39H70M61 46H70M49 63L64 59" />
      <circle cx="47.5" cy="46" r="4" fill="currentColor" stroke="none" />
    </>
  ),
  panic: (
    <>
      <path d="M43 35H52M61 35H70" />
      <circle cx="47.5" cy="46" r="3.5" />
      <circle cx="65.5" cy="46" r="3.5" />
      <path d="M56.5 58L60 62L56.5 66L53 62Z" fill="currentColor" />
    </>
  ),
  done: <path d="M43 45H52M61 45H70M48 61H65" />,
  pleased: (
    <>
      <circle cx="47.5" cy="45" r="4" fill="currentColor" stroke="none" />
      <circle cx="65.5" cy="45" r="4" fill="currentColor" stroke="none" />
      <path d="M49 58Q56.5 68 64 58" />
    </>
  ),
};

const brace =
  "M34 3.75H32C24 3.75 21.5 8 21.5 16V36C21.5 45 15 50 3.75 50C15 50 21.5 55 21.5 64V84C21.5 92 24 96.25 32 96.25H34";

/**
 * Brand mascot (playbook §03). Minimum height 24px; pass `face={false}` below that.
 * The stroke is fixed at 7.5% of the mark height. Do not thin, rotate or add effects.
 */
export function BraceBuddy({
  expression = "deadpan",
  face = true,
  live = false,
  className,
  title,
}: {
  expression?: Expression;
  face?: boolean;
  /** Start on a random expression and change mood now and then (live-face.tsx). Ignores `expression`. */
  live?: boolean;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 113 100"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g className="stroke-lime" strokeWidth="7.5">
        <path d={brace} />
        <path d={brace} transform="matrix(-1 0 0 1 113 0)" />
      </g>
      {face &&
        (live ? (
          <LiveFace />
        ) : (
          <g className="mn-blink text-paper" stroke="currentColor" strokeWidth="3">
            {faces[expression]}
          </g>
        ))}
    </svg>
  );
}
