"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { addDays, startOfWeek } from "date-fns";
import { AppShell } from "@/components/layout/AppShell";
import { useAppStore } from "@/store/useAppStore";
import { PlanningGrid } from "@/components/planning/PlanningGrid";
import { AgendaView } from "@/components/planning/AgendaView";
import { CoFilter } from "@/components/planning/CoFilter";
import { StatusFilter } from "@/components/planning/StatusFilter";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Grid3x3, List } from "lucide-react";
import type { OperationStatus } from "@/types";
import { STATUS_ORDER } from "@/lib/constants";

type MainView = "co" | "agenda";
type Period = "week" | "2weeks" | "month" | "custom";

const MAIN_VIEWS: { key: MainView; label: string; icon: typeof Grid3x3 }[] = [
  { key: "co", label: "Planning CO", icon: Grid3x3 },
  { key: "agenda", label: "Agenda", icon: List },
];

const SUBTITLES: Record<MainView, string> = {
  co: "Vue par chargé d'opérations et par jour",
  agenda: "Liste chronologique des opérations",
};

function PlanningContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const operations = useAppStore((s) => s.operations);
  const users = useAppStore((s) => s.users);

  const viewParam = searchParams.get("view");
  const mainView: MainView = viewParam === "agenda" ? "agenda" : "co";

  const cos = useMemo(() => users.filter((u) => u.role === "co"), [users]);
  const [selectedCoIds, setSelectedCoIds] = useState<string[]>([]);

  useEffect(() => {
    if (cos.length > 0 && selectedCoIds.length === 0) {
      setSelectedCoIds(cos.map((c) => c.id));
    }
  }, [cos, selectedCoIds.length]);

  const visibleCos = useMemo(
    () => cos.filter((c) => selectedCoIds.includes(c.id)),
    [cos, selectedCoIds]
  );

  const [selectedStatuses, setSelectedStatuses] = useState<OperationStatus[]>([
    ...STATUS_ORDER,
  ]);

  const filteredOperations = useMemo(
    () => operations.filter((op) => selectedStatuses.includes(op.status)),
    [operations, selectedStatuses]
  );

  const [period, setPeriod] = useState<Period>("week");
  const [startDate, setStartDate] = useState(() =>
    startOfWeek(new Date(), { weekStartsOn: 1 })
  );
  const [customEnd, setCustomEnd] = useState("");

  const endDate = useMemo(() => {
    switch (period) {
      case "week":
        return addDays(startDate, 6);
      case "2weeks":
        return addDays(startDate, 13);
      case "month":
        return addDays(startDate, 29);
      case "custom":
        return customEnd ? new Date(customEnd) : addDays(startDate, 6);
      default:
        return addDays(startDate, 6);
    }
  }, [period, startDate, customEnd]);

  const setMainView = (v: MainView) => {
    router.push(`/planning?view=${v}`);
  };

  const shift = (days: number) => {
    setStartDate((d) => addDays(d, days));
  };

  return (
    <AppShell title="Planning" subtitle={SUBTITLES[mainView]}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
          {MAIN_VIEWS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setMainView(key)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap",
                mainView === key
                  ? "bg-white text-primary-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {mainView === "co" && (
        <div className="flex flex-wrap items-end gap-4 mb-6">
          <div className="w-44">
            <Select
              label="Période"
              value={period}
              onChange={(e) => setPeriod(e.target.value as Period)}
              options={[
                { value: "week", label: "1 semaine" },
                { value: "2weeks", label: "2 semaines" },
                { value: "month", label: "1 mois" },
                { value: "custom", label: "Personnalisée" },
              ]}
            />
          </div>
          <div className="w-44">
            <Input
              label="Date de début"
              type="date"
              value={startDate.toISOString().slice(0, 10)}
              onChange={(e) => setStartDate(new Date(e.target.value))}
            />
          </div>
          {period === "custom" && (
            <div className="w-44">
              <Input
                label="Date de fin"
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
              />
            </div>
          )}
          <div className="flex gap-2 pb-1">
            <Button variant="ghost" size="sm" onClick={() => shift(-7)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => shift(7)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <CoFilter cos={cos} selectedIds={selectedCoIds} onChange={setSelectedCoIds} />
        </div>
      )}

      {mainView === "co" && (
        <div className="mb-6">
          <StatusFilter
            selectedStatuses={selectedStatuses}
            onChange={setSelectedStatuses}
          />
        </div>
      )}

      {mainView === "co" && (
        <div className="glass-card p-4 overflow-hidden">
          <PlanningGrid
            startDate={startDate}
            endDate={endDate}
            operations={filteredOperations}
            cos={visibleCos}
          />
        </div>
      )}

      {mainView === "agenda" && <AgendaView />}
    </AppShell>
  );
}

export default function PlanningPage() {
  return (
    <Suspense fallback={null}>
      <PlanningContent />
    </Suspense>
  );
}
