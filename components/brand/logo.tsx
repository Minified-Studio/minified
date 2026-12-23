import { BraceBuddy } from "./brace-buddy";

/** Horizontal lockup, the default logo. The wordmark is always lowercase. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <BraceBuddy live className="h-7 w-auto" />
      <span className="font-display text-2xl font-bold tracking-[-0.02em]">minified</span>
    </span>
  );
}
