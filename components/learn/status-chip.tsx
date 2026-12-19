import { statusLabel, type TopicStatus } from "@/lib/curriculum";

const style: Record<TopicStatus, string> = {
  planned: "border-graphite text-slate",
  drafting: "border-ice text-ice",
  reviewed: "border-ice text-ice",
  published: "border-lime text-lime",
};

export function StatusChip({ status }: { status: TopicStatus }) {
  return (
    <span className={`shrink-0 border px-2 py-0.5 font-mono text-xs ${style[status]}`}>
      {statusLabel[status]}
    </span>
  );
}
