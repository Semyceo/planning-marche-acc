"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  parseISO,
  isWithinInterval,
  startOfDay,
  endOfDay,
} from "date-fns";
import { fr } from "date-fns/locale";
import type { Operation } from "@/types";
import { STATUS_META } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalendarMonthProps {
  currentDate: Date;
  onDateChange: (d: Date) => void;
  operations: Operation[];
  onDayClick?: (d: Date) => void;
}

export function CalendarMonth({
  currentDate,
  onDateChange,
  operations,
  onDayClick,
}: CalendarMonthProps) {
  const days = useMemo(() => {
    const start = startOfMonth(currentDate);
    const end = endOfMonth(currentDate);
    const monthDays = eachDayOfInterval({ start, end });
    const padStart = start.getDay() === 0 ? 6 : start.getDay() - 1;
    const padded: (Date | null)[] = Array(padStart).fill(null);
    return [...padded, ...monthDays];
  }, [currentDate]);

  const opsForDay = (day: Date) =>
    operations.filter((op) =>
      isWithinInterval(day, {
        start: startOfDay(parseISO(op.globalStartDate)),
        end: endOfDay(parseISO(op.globalEndDate)),
      })
    );

  const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" onClick={() => onDateChange(subMonths(currentDate, 1))}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <h3 className="font-semibold capitalize">
          {format(currentDate, "MMMM yyyy", { locale: fr })}
        </h3>
        <Button variant="ghost" size="sm" onClick={() => onDateChange(addMonths(currentDate, 1))}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-lg overflow-hidden border border-slate-200">
        {weekDays.map((d) => (
          <div key={d} className="bg-slate-50 text-center text-xs font-medium text-slate-500 py-2">
            {d}
          </div>
        ))}
        {days.map((day, i) => {
          if (!day) {
            return <div key={`empty-${i}`} className="bg-white min-h-[80px]" />;
          }
          const dayOps = opsForDay(day);
          const isToday = isSameDay(day, new Date());
          return (
            <div
              key={day.toISOString()}
              onClick={() => onDayClick?.(day)}
              className={cn(
                "bg-white min-h-[80px] p-1.5 cursor-pointer hover:bg-slate-50 transition-colors",
                !isSameMonth(day, currentDate) && "opacity-40",
                isToday && "ring-2 ring-inset ring-primary-400"
              )}
            >
              <span className={cn("text-xs font-medium", isToday && "text-primary-600")}>
                {format(day, "d")}
              </span>
              <div className="mt-1 space-y-0.5">
                {dayOps.slice(0, 3).map((op) => (
                  <Link
                    key={op.id}
                    href={`/operations/${op.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="block text-[10px] px-1 py-0.5 rounded truncate text-white cursor-pointer"
                    style={{ backgroundColor: STATUS_META[op.status].color }}
                  >
                    {op.reference}
                  </Link>
                ))}
                {dayOps.length > 3 && (
                  <span className="text-[10px] text-slate-400">+{dayOps.length - 3}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
