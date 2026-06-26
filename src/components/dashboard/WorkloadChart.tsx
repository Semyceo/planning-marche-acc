"use client";

import { useMemo } from "react";
import type { Operation, User } from "@/types";
import { spanDays } from "@/lib/dates";
import { STATUS_META } from "@/lib/constants";
import { Card } from "@/components/ui/Card";

interface WorkloadChartProps {
  operations: Operation[];
  cos: User[];
}

export function WorkloadChart({ operations, cos }: WorkloadChartProps) {
  const data = useMemo(() => {
    return cos.map((co) => {
      const ops = operations.filter((o) => o.coId === co.id);
      const active = ops.filter((o) => o.status === "active").length;
      const planned = ops.filter((o) => o.status === "planned").length;
      const draft = ops.filter((o) => o.status === "draft").length;
      const paused = ops.filter((o) => o.status === "paused").length;
      const totalDays = ops.reduce((sum, op) => {
        return sum + spanDays(op.globalStartDate, op.globalEndDate).length;
      }, 0);
      return {
        co,
        total: ops.length,
        active,
        planned,
        draft,
        paused,
        totalDays,
      };
    });
  }, [operations, cos]);

  const maxDays = Math.max(...data.map((d) => d.totalDays), 1);

  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">Charge de travail par CO</h3>
      <div className="space-y-4">
        {data.map((d) => (
          <div key={d.co.id}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-slate-700">
                {d.co.firstName} {d.co.lastName}
              </span>
              <span className="text-xs text-slate-500">
                {d.total} op. · {d.totalDays} jours planifiés
              </span>
            </div>
            <div className="h-6 bg-slate-100 rounded-full overflow-hidden flex">
              {d.active > 0 && (
                <div
                  className="h-full"
                  style={{
                    width: `${(d.active / d.total) * (d.totalDays / maxDays) * 100}%`,
                    backgroundColor: STATUS_META.active.color,
                    minWidth: d.active > 0 ? "4px" : 0,
                  }}
                  title={`${d.active} démarrée(s)`}
                />
              )}
              {d.planned > 0 && (
                <div
                  className="h-full"
                  style={{
                    width: `${(d.planned / d.total) * (d.totalDays / maxDays) * 100}%`,
                    backgroundColor: STATUS_META.planned.color,
                    minWidth: d.planned > 0 ? "4px" : 0,
                  }}
                  title={`${d.planned} programmée(s)`}
                />
              )}
              {d.paused > 0 && (
                <div
                  className="h-full"
                  style={{
                    width: `${(d.paused / d.total) * (d.totalDays / maxDays) * 100}%`,
                    backgroundColor: STATUS_META.paused.color,
                    minWidth: d.paused > 0 ? "4px" : 0,
                  }}
                />
              )}
              {d.draft > 0 && (
                <div
                  className="h-full"
                  style={{
                    width: `${(d.draft / d.total) * (d.totalDays / maxDays) * 100}%`,
                    backgroundColor: STATUS_META.draft.color,
                    minWidth: d.draft > 0 ? "4px" : 0,
                  }}
                />
              )}
            </div>
            <div className="flex gap-3 mt-1 text-[10px] text-slate-500">
              <span>{d.active} démarrées</span>
              <span>{d.planned} programmées</span>
              <span>{d.paused} en pause</span>
              <span>{d.draft} prévues</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
