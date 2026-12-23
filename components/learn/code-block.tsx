"use client";

import { useRef, useState } from "react";

/** A fenced code block with a copy button. Replaces <pre> in MDX. */
export function CodeBlock(props: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can be refused; the text stays selectable.
    }
  }

  return (
    <div className="group relative mt-6">
      <pre ref={ref} className="overflow-x-auto border border-graphite bg-carbon p-4 pt-10 text-sm" {...props} />
      <button
        type="button"
        onClick={copy}
        className="absolute top-2 right-2 border border-graphite bg-ink px-3 py-1 font-mono text-xs text-slate transition-colors hover:border-lime hover:text-lime"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
