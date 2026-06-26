import type { LotKey } from "@/types";
import { LOT_META } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface LotBadgeProps {
  lotKey: LotKey;
  size?: "sm" | "md";
}

export function LotBadge({ lotKey, size = "md" }: LotBadgeProps) {
  const meta = LOT_META[lotKey];
  return (
    <span
      className={cn(
        "badge text-white",
        size === "sm" && "text-[10px] px-2 py-0.5"
      )}
      style={{ backgroundColor: meta.color }}
    >
      {meta.label}
    </span>
  );
}
