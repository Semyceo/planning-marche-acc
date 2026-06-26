"use client";

import type { OperationStatus } from "@/types";
import { STATUS_META, STATUS_ORDER } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StatusFilterProps {
  selectedStatuses: OperationStatus[];
  onChange: (statuses: OperationStatus[]) => void;
}

export function StatusFilter({ selectedStatuses, onChange }: StatusFilterProps) {
  const allSelected = selectedStatuses.length === STATUS_ORDER.length;

  const toggle = (status: OperationStatus) => {
    if (selectedStatuses.includes(status)) {
      if (selectedStatuses.length === 1) return;
      onChange(selectedStatuses.filter((s) => s !== status));
    } else {
      onChange([...selectedStatuses, status]);
    }
  };

  const selectAll = () => onChange([...STATUS_ORDER]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-medium text-slate-700">Statuts</label>
        {!allSelected && (
          <button
            type="button"
            onClick={selectAll}
            className="text-xs text-primary-600 hover:text-primary-700 cursor-pointer"
          >
            Tout afficher
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {STATUS_ORDER.map((status) => {
          const meta = STATUS_META[status];
          const active = selectedStatuses.includes(status);
          return (
            <button
              key={status}
              type="button"
              onClick={() => toggle(status)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer",
                active
                  ? cn(meta.bgClass, meta.borderClass, meta.textClass)
                  : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
              )}
            >
              <span
                className={cn(
                  "w-2 h-2 rounded-full shrink-0",
                  active ? meta.dotClass : "bg-slate-300"
                )}
              />
              {meta.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
