"use client";

import { useMemo, useState } from "react";
import type { OperationStatus, LotKey } from "@/types";
import { STATUS_META } from "@/lib/constants";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Search, X } from "lucide-react";

export interface OperationFiltersState {
  search: string;
  status: OperationStatus | "";
  lotKey: LotKey | "";
  coId: string;
}

interface OperationFiltersProps {
  filters: OperationFiltersState;
  onChange: (f: OperationFiltersState) => void;
  showCoFilter?: boolean;
  coOptions?: { value: string; label: string }[];
}

export function OperationFilters({
  filters,
  onChange,
  showCoFilter,
  coOptions = [],
}: OperationFiltersProps) {
  const statusOptions = useMemo(
    () =>
      Object.entries(STATUS_META).map(([k, v]) => ({
        value: k,
        label: v.label,
      })),
    []
  );

  const hasFilters =
    filters.search || filters.status || filters.lotKey || filters.coId;

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <div className="flex-1 min-w-[200px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Rechercher…"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="pl-9"
          />
        </div>
      </div>
      <div className="w-44">
        <Select
          options={[{ value: "", label: "Tous statuts" }, ...statusOptions]}
          value={filters.status}
          onChange={(e) =>
            onChange({ ...filters, status: e.target.value as OperationStatus | "" })
          }
        />
      </div>
      {showCoFilter && (
        <div className="w-48">
          <Select
            options={[{ value: "", label: "Tous les CO" }, ...coOptions]}
            value={filters.coId}
            onChange={(e) => onChange({ ...filters, coId: e.target.value })}
          />
        </div>
      )}
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            onChange({ search: "", status: "", lotKey: "", coId: "" })
          }
        >
          <X className="w-4 h-4" />
          Effacer
        </Button>
      )}
    </div>
  );
}

export function filterOperations<T extends { title: string; reference: string; status: OperationStatus; coId: string; lots: { lotKey: LotKey }[] }>(
  items: T[],
  filters: OperationFiltersState
): T[] {
  return items.filter((op) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !op.title.toLowerCase().includes(q) &&
        !op.reference.toLowerCase().includes(q)
      )
        return false;
    }
    if (filters.status && op.status !== filters.status) return false;
    if (filters.lotKey && !op.lots.some((l) => l.lotKey === filters.lotKey))
      return false;
    if (filters.coId && op.coId !== filters.coId) return false;
    return true;
  });
}
