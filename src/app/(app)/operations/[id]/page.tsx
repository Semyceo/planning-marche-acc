"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import { OperationForm } from "@/components/operations/OperationForm";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { LotBadge } from "@/components/ui/LotBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { PERMISSIONS, STATUS_META, STATUS_TRANSITIONS } from "@/lib/constants";
import { formatDateTime, formatRange } from "@/lib/dates";
import type { OperationStatus } from "@/types";
import { MapPin, Trash2, Edit, ArrowRight } from "lucide-react";
import { useToast } from "@/components/ui/Toaster";

export default function OperationDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const user = useCurrentUser();
  const { toast } = useToast();

  const operation = useAppStore((s) => s.operations.find((o) => o.id === id));
  const buildings = useAppStore((s) => s.buildings);
  const floors = useAppStore((s) => s.floors);
  const services = useAppStore((s) => s.services);
  const companies = useAppStore((s) => s.companies);
  const users = useAppStore((s) => s.users);
  const changeStatus = useAppStore((s) => s.changeStatus);
  const deleteOperation = useAppStore((s) => s.deleteOperation);

  const [editing, setEditing] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState<OperationStatus>("planned");
  const [deleteModal, setDeleteModal] = useState(false);

  if (!user || !operation) {
    return (
      <AppShell title="Opération introuvable">
        <p className="text-slate-500">Cette opération n&apos;existe pas.</p>
        <Button variant="secondary" className="mt-4" onClick={() => router.push("/operations")}>
          Retour
        </Button>
      </AppShell>
    );
  }

  const canEdit = PERMISSIONS.canEditOperation(user.role, user.id, operation.coId);
  const canDelete = PERMISSIONS.canDeleteOperation(user.role, user.id, operation.coId);
  const canChangeStatus = PERMISSIONS.canChangeStatus(user.role, user.id, operation.coId);

  const building = buildings.find((b) => b.id === operation.location.buildingId);
  const floor = floors.find((f) => f.id === operation.location.floorId);
  const service = services.find((s) => s.id === operation.location.serviceId);
  const co = users.find((u) => u.id === operation.coId);

  const transitions = STATUS_TRANSITIONS[operation.status];

  const handleStatusChange = () => {
    changeStatus(operation.id, newStatus);
    setStatusModal(false);
    toast(`Statut mis à jour : ${STATUS_META[newStatus].label}`, "success");
  };

  const handleDelete = () => {
    deleteOperation(operation.id);
    toast("Opération supprimée", "success");
    router.push("/operations");
  };

  if (editing && canEdit) {
    return (
      <AppShell title="Modifier l'opération" subtitle={operation.reference}>
        <OperationForm operation={operation} mode="edit" />
      </AppShell>
    );
  }

  return (
    <AppShell title={operation.title} subtitle={operation.reference}>
      <div className="flex flex-wrap gap-3 mb-6">
        <StatusBadge status={operation.status} />
        {canEdit && (
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
            <Edit className="w-4 h-4" />
            Modifier
          </Button>
        )}
        {canChangeStatus && transitions.length > 0 && (
          <Button variant="secondary" size="sm" onClick={() => setStatusModal(true)}>
            <ArrowRight className="w-4 h-4" />
            Changer le statut
          </Button>
        )}
        {canDelete && (
          <Button variant="danger" size="sm" onClick={() => setDeleteModal(true)}>
            <Trash2 className="w-4 h-4" />
            Supprimer
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="font-semibold mb-3">Description</h3>
            <p className="text-slate-600">{operation.description || "—"}</p>
          </Card>

          <Card>
            <h3 className="font-semibold mb-3">Lots & entreprises</h3>
            <div className="space-y-4">
              {operation.lots.map((l) => {
                const company = companies.find((c) => c.id === l.companyId);
                return (
                  <div key={l.lotKey} className="p-3 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-2 mb-2">
                      <LotBadge lotKey={l.lotKey} />
                      <span className="text-sm text-slate-600">
                        {company?.name} ({company?.isTitulaire ? "Titulaire" : "Substitut"})
                      </span>
                    </div>
                    {l.description && (
                      <p className="text-sm text-slate-500 mb-1">{l.description}</p>
                    )}
                    {l.hasCustomDates && (
                      <p className="text-xs text-primary-600">
                        Dates spécifiques : {formatRange(l.startDate, l.endDate)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          {operation.notes && (
            <Card>
              <h3 className="font-semibold mb-3">Notes</h3>
              <p className="text-slate-600">{operation.notes}</p>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold mb-3">Informations</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-slate-500">Période</dt>
                <dd className="font-medium">
                  {formatRange(operation.globalStartDate, operation.globalEndDate)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Chargé d&apos;opérations</dt>
                <dd className="font-medium">
                  {co ? `${co.firstName} ${co.lastName}` : "—"}
                </dd>
              </div>
              {operation.poNumber && (
                <div>
                  <dt className="text-slate-500">Bon de commande</dt>
                  <dd className="font-medium font-mono">{operation.poNumber}</dd>
                </div>
              )}
              <div>
                <dt className="text-slate-500">Localisation</dt>
                <dd className="font-medium flex items-start gap-1">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  {building?.name} · {floor?.label}
                  {service && ` · ${service.label}`}
                  {operation.location.detail && ` — ${operation.location.detail}`}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Créée le</dt>
                <dd>{formatDateTime(operation.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Mise à jour</dt>
                <dd>{formatDateTime(operation.updatedAt)}</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h3 className="font-semibold mb-3">Historique des statuts</h3>
            <div className="space-y-2">
              {operation.statusHistory.map((ev, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <StatusBadge status={ev.status} size="sm" />
                  <span className="text-slate-500 text-xs">
                    {formatDateTime(ev.at)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Modal open={statusModal} onClose={() => setStatusModal(false)} title="Changer le statut">
        <Select
          label="Nouveau statut"
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value as OperationStatus)}
          options={transitions.map((s) => ({
            value: s,
            label: STATUS_META[s].label,
          }))}
        />
        <div className="flex gap-3 mt-4">
          <Button variant="cta" onClick={handleStatusChange}>Confirmer</Button>
          <Button variant="secondary" onClick={() => setStatusModal(false)}>Annuler</Button>
        </div>
      </Modal>

      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} title="Supprimer l'opération">
        <p className="text-slate-600 mb-4">
          Êtes-vous sûr de vouloir supprimer l&apos;opération {operation.reference} ?
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={handleDelete}>Supprimer</Button>
          <Button variant="secondary" onClick={() => setDeleteModal(false)}>Annuler</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
