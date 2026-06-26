"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import { OperationCard } from "@/components/ui/OperationCard";
import { OperationFilters, filterOperations, type OperationFiltersState } from "@/components/operations/OperationFilters";
import { Button } from "@/components/ui/Button";
import { PERMISSIONS } from "@/lib/constants";

export default function OperationsPage() {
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

  const filtered = useMemo(
    () => filterOperations(operations, filters),
    [operations, filters]
  );

  const sorted = useMemo(
    () =>
      [...filtered].sort(
        (a, b) =>
          new Date(b.globalStartDate).getTime() - new Date(a.globalStartDate).getTime()
      ),
    [filtered]
  );

  if (!user) return null;

  return (
    <AppShell title="Opérations" subtitle={`${sorted.length} opération(s)`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <OperationFilters
          filters={filters}
          onChange={setFilters}
          showCoFilter={user.role === "manager"}
          coOptions={coOptions}
        />
        {PERMISSIONS.canCreateOperation(user.role) && (
          <Link href="/operations/new" className="shrink-0">
            <Button variant="cta">
              <Plus className="w-4 h-4" />
              Créer
            </Button>
          </Link>
        )}
      </div>

      {sorted.length === 0 ? (
        <p className="text-center text-slate-500 py-12">Aucune opération trouvée.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sorted.map((op) => (
            <OperationCard key={op.id} operation={op} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
