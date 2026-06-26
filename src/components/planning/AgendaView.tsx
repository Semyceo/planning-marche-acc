"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import {
  OperationFilters,
  filterOperations,
  type OperationFiltersState,
} from "@/components/operations/OperationFilters";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { LotBadge } from "@/components/ui/LotBadge";
import { Card } from "@/components/ui/Card";
import { formatRange, formatDate } from "@/lib/dates";
import { ChevronRight } from "lucide-react";

export function AgendaView() {
  const user = useCurrentUser();
  const operations = useAppStore((s) => s.operations);
  const users = useAppStore((s) => s.users);

  const [filters, setFilters] = useState<OperationFiltersState>({
    search: "",
    status: "",
    lotKey: "",
    coId: "",
  });

  const coOptions = useMemo(
    () =>
      users
        .filter((u) => u.role === "co")
        .map((u) => ({ value: u.id, label: `${u.firstName} ${u.lastName}` })),
    [users]
  );

  const sorted = useMemo(
    () =>
      [...filterOperations(operations, filters)].sort(
        (a, b) =>
          new Date(a.globalStartDate).getTime() - new Date(b.globalStartDate).getTime()
      ),
    [operations, filters]
  );

  const grouped = useMemo(() => {
    const groups: Record<string, typeof sorted> = {};
    sorted.forEach((op) => {
      const key = formatDate(op.globalStartDate, "MMMM yyyy");
      if (!groups[key]) groups[key] = [];
      groups[key].push(op);
    });
    return groups;
  }, [sorted]);

  if (!user) return null;

  return (
    <>
      <div className="mb-6">
        <OperationFilters
          filters={filters}
          onChange={setFilters}
          showCoFilter={user.role === "manager"}
          coOptions={coOptions}
        />
      </div>

      {Object.keys(grouped).length === 0 ? (
        <p className="text-center text-slate-500 py-12">Aucune opération.</p>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([month, ops]) => (
            <div key={month}>
              <h2 className="text-lg font-semibold capitalize mb-4 sticky top-20 bg-slate-50/90 backdrop-blur py-2 z-10">
                {month}
              </h2>
              <div className="space-y-3">
                {ops.map((op) => (
                  <Link
                    key={op.id}
                    href={`/operations/${op.id}`}
                    className="block cursor-pointer"
                  >
                    <Card hover className="flex items-center gap-4">
                      <div className="text-center shrink-0 w-16">
                        <p className="text-2xl font-bold text-primary-600">
                          {formatDate(op.globalStartDate, "dd")}
                        </p>
                        <p className="text-xs text-slate-500 uppercase">
                          {formatDate(op.globalStartDate, "MMM")}
                        </p>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-slate-500">
                            {op.reference}
                          </span>
                          <StatusBadge status={op.status} size="sm" />
                        </div>
                        <h3 className="font-semibold truncate">{op.title}</h3>
                        <p className="text-sm text-slate-500">
                          {formatRange(op.globalStartDate, op.globalEndDate)}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {op.lots.map((l) => (
                            <LotBadge key={l.lotKey} lotKey={l.lotKey} size="sm" />
                          ))}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
