"use client";

import Link from "next/link";
import {
  format,
  addDays,
  subDays,
  parseISO,
  isWithinInterval,
  startOfDay,
  endOfDay,
  isSameDay,
} from "date-fns";
import { fr } from "date-fns/locale";
import type { Operation } from "@/types";
import { STATUS_META } from "@/lib/constants";
import { formatRange } from "@/lib/dates";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

interface CalendarDayProps {
  currentDate: Date;
  onDateChange: (d: Date) => void;
  operations: Operation[];
}

export function CalendarDay({ currentDate, onDateChange, operations }: CalendarDayProps) {
  const dayOps = operations.filter((op) =>
    isWithinInterval(currentDate, {
      start: startOfDay(parseISO(op.globalStartDate)),
      end: endOfDay(parseISO(op.globalEndDate)),
    })
  );

  const isToday = isSameDay(currentDate, new Date());

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" onClick={() => onDateChange(subDays(currentDate, 1))}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <h3 className={cn("font-semibold capitalize", isToday && "text-primary-600")}>
          {format(currentDate, "EEEE d MMMM yyyy", { locale: fr })}
        </h3>
        <Button variant="ghost" size="sm" onClick={() => onDateChange(addDays(currentDate, 1))}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {dayOps.length === 0 ? (
        <Card>
          <p className="text-slate-500 text-center py-8">Aucune opération ce jour</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {dayOps.map((op) => (
            <Link key={op.id} href={`/operations/${op.id}`} className="block cursor-pointer">
              <Card hover className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 font-mono">{op.reference}</p>
                  <h4 className="font-semibold">{op.title}</h4>
                  <p className="text-sm text-slate-500 mt-1">
                    {formatRange(op.globalStartDate, op.globalEndDate)}
                  </p>
                </div>
                <StatusBadge status={op.status} />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
