"use client";

import type { User } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

interface CoFilterProps {
  cos: User[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export function CoFilter({ cos, selectedIds, onChange }: CoFilterProps) {
  const allSelected = selectedIds.length === cos.length;

  const toggle = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length === 1) return;
      onChange(selectedIds.filter((x) => x !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  const selectAll = () => onChange(cos.map((c) => c.id));

  return (
    <div className="flex-1 min-w-[240px]">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-medium text-slate-700">Chargés d&apos;opérations</label>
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
        {cos.map((co) => {
          const active = selectedIds.includes(co.id);
          return (
            <button
              key={co.id}
              type="button"
              onClick={() => toggle(co.id)}
              className={cn(
                "flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer",
                active
                  ? "bg-primary-50 border-primary-200 text-primary-800"
                  : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
              )}
            >
              <Avatar initials={co.initials} colorClass={co.avatarColor} size="sm" />
              {co.firstName} {co.lastName.charAt(0)}.
            </button>
          );
        })}
      </div>
    </div>
  );
}
