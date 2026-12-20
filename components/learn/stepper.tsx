"use client";

import { useState } from "react";
import { Cells, Flow, Stack } from "./visuals";

type Frame = {
  say: string;
  cells?: { values: (string | number)[]; hot?: number[]; dim?: number[]; marks?: Record<number, string> };
  stack?: { name: string; detail?: string }[];
  flow?: { nodes: { label: string; sub?: string; arrow?: string }[]; hot?: number };
};

/**
 * Walk through a process one frame at a time. Each frame has a sentence (say) and optionally
 * one picture: cells, stack or flow. Use it where order matters, like a search or a call.
 * Nothing is stored or sent.
 */
export function Stepper({ frames, title }: { frames: Frame[]; title?: string }) {
  const [i, setI] = useState(0);
  const f = frames[i];
  return (
    <div className="mt-6 border border-graphite bg-carbon p-5">
      <p className="font-mono text-xs text-slate">
        {title ? `${title} · ` : ""}step {i + 1} of {frames.length}
      </p>
      <p className="mt-3 font-display font-bold">{f.say}</p>
      <div className="[&_figure]:border-0 [&_figure]:bg-transparent [&_figure]:p-0">
        {f.cells && <Cells {...f.cells} />}
        {f.stack && <Stack frames={f.stack} title=" " />}
        {f.flow && <Flow {...f.flow} />}
      </div>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          disabled={i === 0}
          className="border border-graphite px-4 py-2 font-mono text-sm hover:border-slate disabled:opacity-40"
          onClick={() => setI(i - 1)}
        >
          Back
        </button>
        <button
          type="button"
          disabled={i === frames.length - 1}
          className="border border-lime px-4 py-2 font-mono text-sm text-lime disabled:border-graphite disabled:text-slate disabled:opacity-40"
          onClick={() => setI(i + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
