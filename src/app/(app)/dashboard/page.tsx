"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ClipboardList, Activity, Pause, FileEdit } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import { Card } from "@/components/ui/Card";
import { WorkloadChart } from "@/components/dashboard/WorkloadChart";
import { OperationCard } from "@/components/ui/OperationCard";
import { PERMISSIONS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const user = useCurrentUser();
  const operations = useAppStore((s) => s.operations);
  const users = useAppStore((s) => s.users);

  const cos = useMemo(() => users.filter((u) => u.role === "co"), [users]);

  const myOps = useMemo(
    () => (user ? operations.filter((o) => o.coId === user.id) : []),
    [operations, user]
  );

  const stats = useMemo(() => {
    const ops = user?.role === "manager" ? operations : myOps;
    return {
      total: ops.length,
      active: ops.filter((o) => o.status === "active").length,
      planned: ops.filter((o) => o.status === "planned").length,
      paused: ops.filter((o) => o.status === "paused").length,
      draft: ops.filter((o) => o.status === "draft").length,
    };
  }, [operations, myOps, user]);

  if (!user) return null;

  const isManager = user.role === "manager";

  const kpis = [
    { label: "Total", value: stats.total, icon: ClipboardList, color: "text-primary-600 bg-primary-50" },
    { label: "Démarrées", value: stats.active, icon: Activity, color: "text-cta-600 bg-cta-50" },
    { label: "Programmées", value: stats.planned, icon: FileEdit, color: "text-primary-600 bg-primary-50" },
    { label: "En pause", value: stats.paused, icon: Pause, color: "text-amber-600 bg-amber-50" },
  ];

  return (
    <AppShell
      title="Tableau de bord"
      subtitle={
        isManager
          ? "Vue d'ensemble des opérations"
          : `Bienvenue ${user.firstName} — vos opérations`
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((k) => (
          <Card key={k.label} className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${k.color}`}>
              <k.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{k.value}</p>
              <p className="text-sm text-slate-500">{k.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {isManager && PERMISSIONS.canViewWorkload(user.role) && (
        <div className="mb-8">
          <WorkloadChart operations={operations} cos={cos} />
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">
          {isManager ? "Opérations récentes" : "Mes opérations"}
        </h2>
        {!isManager && PERMISSIONS.canCreateOperation(user.role) && (
          <Link href="/operations/new">
            <Button size="sm" variant="cta">Nouvelle opération</Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {(isManager ? operations : myOps)
          .slice()
          .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
          .slice(0, 6)
          .map((op) => (
            <OperationCard key={op.id} operation={op} />
          ))}
      </div>
    </AppShell>
  );
}
