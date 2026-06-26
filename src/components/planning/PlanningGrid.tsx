"use client";

import { useMemo } from "react";
import Link from "next/link";
import { format, eachDayOfInterval } from "date-fns";
import { fr } from "date-fns/locale";
import type { Operation, User } from "@/types";
import { STATUS_META } from "@/lib/constants";
import { Avatar } from "@/components/ui/Avatar";
import { getCoBars, BAR_HEIGHT, BAR_GAP, ROW_PADDING, rowHeight } from "@/lib/planningBars";

interface PlanningGridProps {
  startDate: Date;
  endDate: Date;
  operations: Operation[];
  cos: User[];
}

export function PlanningGrid({ startDate, endDate, operations, cos }: PlanningGridProps) {
  const days = useMemo(
    () => eachDayOfInterval({ start: startDate, end: endDate }),
    [startDate, endDate]
  );

  const coRows = useMemo(
    () =>
      cos.map((co) => {
        const bars = getCoBars(operations, co.id, days);
        const laneCount = bars.length > 0 ? Math.max(...bars.map((b) => b.lane)) + 1 : 0;
        return { co, bars, laneCount, height: rowHeight(laneCount) };
      }),
    [cos, operations, days]
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse min-w-[800px]">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white border border-slate-200 p-2 text-left text-xs font-medium text-slate-500 w-40">
              CO
            </th>
            {days.map((day) => (
              <th
                key={day.toISOString()}
                className="border border-slate-200 p-2 text-center text-xs font-medium text-slate-500 min-w-[100px]"
              >
                <div>{format(day, "EEE", { locale: fr })}</div>
                <div className="font-semibold text-slate-700">{format(day, "d/MM")}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {coRows.map(({ co, bars, laneCount, height }) => (
            <tr key={co.id}>
              <td className="sticky left-0 z-10 bg-white border border-slate-200 p-2 align-top">
                <div className="flex items-center gap-2">
                  <Avatar initials={co.initials} colorClass={co.avatarColor} size="sm" />
                  <span className="text-xs font-medium truncate">
                    {co.firstName} {co.lastName.charAt(0)}.
                  </span>
                </div>
              </td>
              <td colSpan={days.length} className="border border-slate-200 p-0 relative">
                <div className="relative" style={{ minHeight: height }}>
                  {/* Séparateurs verticaux par jour */}
                  <div
                    className="absolute inset-0 grid"
                    style={{ gridTemplateColumns: `repeat(${days.length}, minmax(100px, 1fr))` }}
                  >
                    {days.map((day) => (
                      <div
                        key={day.toISOString()}
                        className="border-r border-slate-100 last:border-r-0"
                      />
                    ))}
                  </div>

                  {/* Barres continues */}
                  <div
                    className="relative grid"
                    style={{
                      gridTemplateColumns: `repeat(${days.length}, minmax(100px, 1fr))`,
                      gridTemplateRows: `repeat(${Math.max(laneCount, 1)}, ${BAR_HEIGHT}px)`,
                      gap: `${BAR_GAP}px 0`,
                      padding: ROW_PADDING,
                    }}
                  >
                    {bars.map((bar) => (
                      <Link
                        key={bar.op.id}
                        href={`/operations/${bar.op.id}`}
                        className="flex items-center px-2 rounded text-[10px] text-white truncate cursor-pointer hover:opacity-90 z-10"
                        style={{
                          gridColumn: `${bar.startCol + 1} / span ${bar.span}`,
                          gridRow: bar.lane + 1,
                          backgroundColor: STATUS_META[bar.op.status].color,
                          height: BAR_HEIGHT,
                        }}
                        title={`${bar.op.reference} — ${bar.op.title}`}
                      >
                        <span className="truncate font-medium">{bar.op.reference}</span>
                        {bar.span > 2 && (
                          <span className="ml-1 truncate opacity-80 hidden sm:inline">
                            — {bar.op.title}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
