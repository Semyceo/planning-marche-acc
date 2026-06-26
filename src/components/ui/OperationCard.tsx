"use client";

import Link from "next/link";
import type { Operation } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { LotBadge } from "@/components/ui/LotBadge";
import { Card } from "@/components/ui/Card";
import { formatRange } from "@/lib/dates";
import { MapPin, User } from "lucide-react";

interface OperationCardProps {
  operation: Operation;
  compact?: boolean;
}

export function OperationCard({ operation, compact }: OperationCardProps) {
  const buildings = useAppStore((s) => s.buildings);
  const floors = useAppStore((s) => s.floors);
  const services = useAppStore((s) => s.services);
  const users = useAppStore((s) => s.users);

  const building = buildings.find((b) => b.id === operation.location.buildingId);
  const floor = floors.find((f) => f.id === operation.location.floorId);
  const service = services.find((sv) => sv.id === operation.location.serviceId);
  const co = users.find((u) => u.id === operation.coId);

  return (
    <Link href={`/operations/${operation.id}`} className="block cursor-pointer">
      <Card hover className={compact ? "p-4" : ""}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 font-mono">{operation.reference}</p>
            <h3 className="font-semibold text-slate-900 truncate">{operation.title}</h3>
          </div>
          <StatusBadge status={operation.status} size="sm" />
        </div>

        {!compact && (
          <p className="text-sm text-slate-600 line-clamp-2 mb-3">{operation.description}</p>
        )}

        <div className="flex flex-wrap gap-1.5 mb-3">
          {operation.lots.map((l) => (
            <LotBadge key={l.lotKey} lotKey={l.lotKey} size="sm" />
          ))}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {building?.name} · {floor?.label}
            {service && ` · ${service.label}`}
          </span>
          {co && (
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {co.firstName} {co.lastName}
            </span>
          )}
        </div>

        <p className="text-xs text-primary-600 mt-2 font-medium">
          {formatRange(operation.globalStartDate, operation.globalEndDate)}
        </p>
      </Card>
    </Link>
  );
}
