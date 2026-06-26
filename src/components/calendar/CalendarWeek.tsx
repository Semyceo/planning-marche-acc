"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addWeeks,
  subWeeks,
  parseISO,
  isWithinInterval,
  startOfDay,
  endOfDay,
  isSameDay,
} from "date-fns";
import { fr } from "date-fns/locale";
import type { Operation } from "@/types";
import { STATUS_META } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalendarWeekProps {
  currentDate: Date;
  onDateChange: (d: Date) => void;
  operations: Operation[];
}

export function CalendarWeek({ currentDate, onDateChange, operations }: CalendarWeekProps) {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const days = useMemo(
    () => eachDayOfInterval({ start: weekStart, end: weekEnd }),
    [weekStart, weekEnd]
  );

  const opsForDay = (day: Date) =>
    operations.filter((op) =>
      isWithinInterval(day, {
        start: startOfDay(parseISO(op.globalStartDate)),
        end: endOfDay(parseISO(op.globalEndDate)),
      })
    );

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" onClick={() => onDateChange(subWeeks(currentDate, 1))}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <h3 className="font-semibold">
          Semaine du {format(weekStart, "dd MMM yyyy", { locale: fr })}
        </h3>
        <Button variant="ghost" size="sm" onClick={() => onDateChange(addWeeks(currentDate, 1))}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-3">
        {days.map((day) => {
          const dayOps = opsForDay(day);
          const isToday = isSameDay(day, new Date());
          return (
            <div
              key={day.toISOString()}
              className={cn(
                "glass-card p-3 min-h-[200px]",
                isToday && "ring-2 ring-primary-400"
              )}
            >
              <p className={cn("text-sm font-semibold mb-2", isToday && "text-primary-600")}>
                {format(day, "EEE d", { locale: fr })}
              </p>
              <div className="space-y-1.5">
                {dayOps.map((op) => (
                  <Link
                    key={op.id}
                    href={`/operations/${op.id}`}
                    className="block p-2 rounded-lg text-xs text-white cursor-pointer hover:opacity-90"
                    style={{ backgroundColor: STATUS_META[op.status].color }}
                  >
                    <p className="font-mono text-[10px] opacity-80">{op.reference}</p>
                    <p className="font-medium truncate">{op.title}</p>
                  </Link>
                ))}
                {dayOps.length === 0 && (
                  <p className="text-xs text-slate-400">Aucune opération</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
