import type { OperationStatus } from "@/types";
import { STATUS_META } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: OperationStatus;
  showDot?: boolean;
  size?: "sm" | "md";
}

export function StatusBadge({ status, showDot = true, size = "md" }: StatusBadgeProps) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        "badge border",
        meta.bgClass,
        meta.textClass,
        meta.borderClass,
        size === "sm" && "text-[10px] px-2 py-0.5"
      )}
    >
      {showDot && <span className={cn("w-2 h-2 rounded-full", meta.dotClass)} />}
      {meta.label}
    </span>
  );
}

export function StatusLegend() {
  const statuses = Object.keys(STATUS_META) as OperationStatus[];
  return (
    <div className="flex flex-wrap gap-3">
      {statuses.map((s) => (
        <StatusBadge key={s} status={s} size="sm" />
      ))}
    </div>
  );
}
