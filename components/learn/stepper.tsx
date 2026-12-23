"use client";

import { useState } from "react";
import { Cells, Flow, Stack } from "./visuals";
import { Memory } from "./memory";
import { Graph, Grid, Hanoi } from "./graphs";
import { HashTable, LinkedList, Ring, Tree, Tube } from "./structures";
import { Gantt, Intervals, Levels, Tiles, Darts } from "./charts";

type Frame = {
  say: string;
  cells?: { values: (string | number)[]; hot?: number[]; dim?: number[]; marks?: Record<number, string> };
  stack?: { name: string; detail?: string }[];
  memory?: React.ComponentProps<typeof Memory>;
  graph?: React.ComponentProps<typeof Graph>;
  grid?: React.ComponentProps<typeof Grid>;
  hanoi?: React.ComponentProps<typeof Hanoi>;
  list?: React.ComponentProps<typeof LinkedList>;
  tube?: React.ComponentProps<typeof Tube>;
  ring?: React.ComponentProps<typeof Ring>;
  table?: React.ComponentProps<typeof HashTable>;
  tree?: React.ComponentProps<typeof Tree>;
  intervals?: React.ComponentProps<typeof Intervals>;
  gantt?: React.ComponentProps<typeof Gantt>;
  levels?: React.ComponentProps<typeof Levels>;
  tiles?: React.ComponentProps<typeof Tiles>;
  darts?: React.ComponentProps<typeof Darts>;
  flow?: { nodes: { label: string; sub?: string; arrow?: string }[]; hot?: number };
};

/**
 * Walk through a process one frame at a time. Each frame has a sentence (say) and optionally
 * one picture: cells, stack, flow, memory, graph or grid. Use it where order matters, like a search or a call.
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
      <div className="mt-2 h-1 bg-graphite" aria-hidden>
        <div
          className="h-full bg-lime transition-[width] duration-300"
          style={{ width: `${((i + 1) / frames.length) * 100}%` }}
        />
      </div>
      <p key={`say-${i}`} aria-live="polite" className="mn-rise mt-3 font-display font-bold">
        {f.say}
      </p>
      <div className="[&_figure]:border-0 [&_figure]:bg-transparent [&_figure]:p-0">
        {f.cells && <Cells {...f.cells} />}
        {f.stack && <Stack frames={f.stack} title=" " />}
        {f.flow && <Flow {...f.flow} />}
        {f.memory && <Memory {...f.memory} />}
        {f.graph && <Graph {...f.graph} />}
        {f.grid && <Grid {...f.grid} />}
        {f.hanoi && <Hanoi {...f.hanoi} />}
        {f.list && <LinkedList {...f.list} />}
        {f.tube && <Tube {...f.tube} />}
        {f.ring && <Ring {...f.ring} />}
        {f.table && <HashTable {...f.table} />}
        {f.tree && <Tree {...f.tree} />}
        {f.intervals && <Intervals {...f.intervals} />}
        {f.gantt && <Gantt {...f.gantt} />}
        {f.levels && <Levels {...f.levels} />}
        {f.tiles && <Tiles {...f.tiles} />}
        {f.darts && <Darts {...f.darts} />}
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
