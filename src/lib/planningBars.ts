import {
  parseISO,
  startOfDay,
  endOfDay,
  isBefore,
  isAfter,
  differenceInCalendarDays,
} from "date-fns";
import type { Operation } from "@/types";

export interface PlanningBar {
  op: Operation;
  startCol: number;
  span: number;
  lane: number;
}

interface BarDraft {
  op: Operation;
  startCol: number;
  span: number;
  endCol: number;
}

function assignLanes(bars: BarDraft[]): PlanningBar[] {
  const sorted = [...bars].sort(
    (a, b) => a.startCol - b.startCol || b.span - a.span
  );
  const laneEnds: number[] = [];

  return sorted.map((bar) => {
    let lane = laneEnds.findIndex((end) => end < bar.startCol);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(bar.endCol);
    } else {
      laneEnds[lane] = bar.endCol;
    }
    return { op: bar.op, startCol: bar.startCol, span: bar.span, lane };
  });
}

export function getCoBars(
  operations: Operation[],
  coId: string,
  days: Date[]
): PlanningBar[] {
  if (days.length === 0) return [];

  const rangeStart = startOfDay(days[0]);
  const rangeEnd = endOfDay(days[days.length - 1]);

  const coOps = operations.filter((op) => {
    if (op.coId !== coId) return false;
    const opStart = startOfDay(parseISO(op.globalStartDate));
    const opEnd = endOfDay(parseISO(op.globalEndDate));
    return !isAfter(opStart, rangeEnd) && !isBefore(opEnd, rangeStart);
  });

  const drafts: BarDraft[] = coOps.map((op) => {
    const opStart = startOfDay(parseISO(op.globalStartDate));
    const opEnd = endOfDay(parseISO(op.globalEndDate));

    const clipStart = isBefore(opStart, rangeStart) ? rangeStart : opStart;
    const clipEnd = isAfter(opEnd, rangeEnd) ? rangeEnd : opEnd;

    const startCol = Math.max(0, differenceInCalendarDays(clipStart, rangeStart));
    const endCol = Math.min(
      days.length - 1,
      differenceInCalendarDays(clipEnd, rangeStart)
    );

    return { op, startCol, span: endCol - startCol + 1, endCol };
  });

  return assignLanes(drafts);
}

export const BAR_HEIGHT = 22;
export const BAR_GAP = 4;
export const ROW_PADDING = 8;

export function rowHeight(laneCount: number): number {
  if (laneCount === 0) return 48;
  return ROW_PADDING * 2 + laneCount * BAR_HEIGHT + (laneCount - 1) * BAR_GAP;
}
