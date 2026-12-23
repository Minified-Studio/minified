import type { MDXComponents } from "mdx/types";
import { Quiz } from "@/components/learn/quiz";
import { Cpu, Gpu, Machine, NetworkPath, Ram, Ssd, Terminal } from "@/components/learn/hardware";
import { GridWalk, HashTable, LinkedList, Ring, Tree, Tube } from "@/components/learn/structures";
import { Flame, Gantt, Intervals, Levels, Tiles, Darts, LineChart, Race, Seesaw } from "@/components/learn/charts";
import { Clock, Venn } from "@/components/learn/maths";
import { Dice, Distribution, Dominoes, Graph, Grid, Hanoi, Pascal } from "@/components/learn/graphs";
import { Memory } from "@/components/learn/memory";
import { Stepper } from "@/components/learn/stepper";
import { Term } from "@/components/learn/term";
import { CodeBlock } from "@/components/learn/code-block";
import { headingId } from "@/components/learn/heading-id";
import {
  Callout,
  Cells,
  Compare,
  Flow,
  Layers,
  Stack,
  Steps,
  Table,
  Timeline,
  Bars,
} from "@/components/learn/visuals";

/* Styles for every .mdx file. */
const components: MDXComponents = {
  Quiz,
  Stepper,
  Term,
  Callout,
  Cells,
  Compare,
  Flow,
  Layers,
  Stack,
  Steps,
  Table,
  Bars,
  Timeline,
  Cpu,
  Ram,
  Gpu,
  Ssd,
  Machine,
  NetworkPath,
  Terminal,
  Memory,
  Clock,
  Venn,
  Graph,
  Dominoes,
  Dice,
  Distribution,
  Pascal,
  Grid,
  Hanoi,
  LineChart,
  Race,
  Flame,
  Seesaw,
  Intervals,
  Gantt,
  Levels,
  Tiles,
  Darts,
  LinkedList,
  GridWalk,
  Tube,
  Ring,
  HashTable,
  Tree,
  h2: (props) => (
    <h2
      id={typeof props.children === "string" ? headingId(props.children) : undefined}
      className="mt-14 text-2xl"
      {...props}
    />
  ),
  h3: (props) => <h3 className="mt-8 text-xl" {...props} />,
  p: (props) => <p className="mt-4 leading-7" {...props} />,
  a: (props) => (
    <a className="text-ice underline underline-offset-4" {...props} />
  ),
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-2 border-ice pl-4 text-slate"
      {...props}
    />
  ),
  code: (props) => (
    <code className="font-mono text-[0.9em] text-ice" {...props} />
  ),
  pre: CodeBlock,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
