import { Badge as BadgeType } from "@/lib/types";

function getBadgeStyle(type: BadgeType): string {
  if (type === "Sale") return "bg-red-500 text-white";
  if (type === "New") return "bg-emerald-500 text-white";
  if (type === "Best Seller") return "bg-amber-500 text-white";
  return "bg-purple-600 text-white";
}

export default function BadgeLabel({ type }: { type: BadgeType }) {
  return (
    <span className={"inline-block text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide " + getBadgeStyle(type)}>
      {type}
    </span>
  );
}
