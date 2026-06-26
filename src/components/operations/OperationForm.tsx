"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import type {
  Operation,
  OperationLotAssignment,
  OperationStatus,
  LotKey,
} from "@/types";
import { LOT_KEYS } from "@/types";
import { LOT_META } from "@/lib/constants";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import { toISO, toDateInput, toTimeInput } from "@/lib/dates";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Plus, Trash2 } from "lucide-react";

interface OperationFormProps {
  operation?: Operation;
  mode: "create" | "edit";
}

interface LotFormRow {
  lotKey: LotKey;
  companyId: string;
  description: string;
  hasCustomDates: boolean;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
}

export function OperationForm({ operation, mode }: OperationFormProps) {
  const router = useRouter();
  const user = useCurrentUser();
  const buildings = useAppStore((s) => s.buildings);
  const floors = useAppStore((s) => s.floors);
  const services = useAppStore((s) => s.services);
  const companies = useAppStore((s) => s.companies);
  const addOperation = useAppStore((s) => s.addOperation);
  const updateOperation = useAppStore((s) => s.updateOperation);

  const [title, setTitle] = useState(operation?.title ?? "");
  const [description, setDescription] = useState(operation?.description ?? "");
  const [status, setStatus] = useState<OperationStatus>(operation?.status ?? "draft");
  const [buildingId, setBuildingId] = useState(operation?.location.buildingId ?? "");
  const [floorId, setFloorId] = useState(operation?.location.floorId ?? "");
  const [serviceId, setServiceId] = useState(operation?.location.serviceId ?? "");
  const [detail, setDetail] = useState(operation?.location.detail ?? "");
  const [poNumber, setPoNumber] = useState(operation?.poNumber ?? "");
  const [notes, setNotes] = useState(operation?.notes ?? "");
  const [globalStartDate, setGlobalStartDate] = useState(
    operation ? toDateInput(operation.globalStartDate) : ""
  );
  const [globalEndDate, setGlobalEndDate] = useState(
    operation ? toDateInput(operation.globalEndDate) : ""
  );
  const [globalStartTime, setGlobalStartTime] = useState(
    operation ? toTimeInput(operation.globalStartDate) : "08:00"
  );
  const [globalEndTime, setGlobalEndTime] = useState(
    operation ? toTimeInput(operation.globalEndDate) : "17:00"
  );

  const initLots = (): LotFormRow[] => {
    if (operation?.lots.length) {
      return operation.lots.map((l) => ({
        lotKey: l.lotKey,
        companyId: l.companyId,
        description: l.description,
        hasCustomDates: l.hasCustomDates,
        startDate: toDateInput(l.startDate),
        endDate: toDateInput(l.endDate),
        startTime: toTimeInput(l.startDate),
        endTime: toTimeInput(l.endDate),
      }));
    }
    return [];
  };

  const [lots, setLots] = useState<LotFormRow[]>(initLots);
  const [error, setError] = useState("");

  const availableFloors = useMemo(
    () => floors.filter((f) => f.buildingId === buildingId),
    [floors, buildingId]
  );

  const addLot = () => {
    const unused = LOT_KEYS.find((k) => !lots.some((l) => l.lotKey === k));
    if (!unused) return;
    const defaultCompany = companies.find((c) => c.lotKey === unused && c.isTitulaire);
    setLots([
      ...lots,
      {
        lotKey: unused,
        companyId: defaultCompany?.id ?? "",
        description: "",
        hasCustomDates: false,
        startDate: globalStartDate,
        endDate: globalEndDate,
        startTime: globalStartTime,
        endTime: globalEndTime,
      },
    ]);
  };

  const removeLot = (idx: number) => {
    setLots(lots.filter((_, i) => i !== idx));
  };

  const updateLot = (idx: number, patch: Partial<LotFormRow>) => {
    setLots(lots.map((l, i) => (i === idx ? { ...l, ...patch } : l)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!title || !buildingId || !floorId || !globalStartDate || !globalEndDate) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    if (lots.length === 0) {
      setError("Ajoutez au moins un lot.");
      return;
    }

    const globalStart = toISO(globalStartDate, globalStartTime);
    const globalEnd = toISO(globalEndDate, globalEndTime);

    const lotAssignments: OperationLotAssignment[] = lots.map((l) => ({
      lotKey: l.lotKey,
      companyId: l.companyId,
      description: l.description,
      hasCustomDates: l.hasCustomDates,
      startDate: l.hasCustomDates
        ? toISO(l.startDate, l.startTime)
        : globalStart,
      endDate: l.hasCustomDates ? toISO(l.endDate, l.endTime) : globalEnd,
    }));

    const ref =
      operation?.reference ??
      `ACC-2026-${String(Math.floor(Math.random() * 900) + 100)}`;

    const payload = {
      reference: ref,
      title,
      description,
      status,
      coId: user.id,
      location: {
        buildingId,
        floorId,
        serviceId: serviceId || null,
        detail,
      },
      globalStartDate: globalStart,
      globalEndDate: globalEnd,
      lots: lotAssignments,
      poNumber: poNumber || undefined,
      notes: notes || undefined,
      createdBy: user.id,
    };

    if (mode === "create") {
      const id = addOperation(payload);
      router.push(`/operations/${id}`);
    } else if (operation) {
      updateOperation(operation.id, payload);
      router.push(`/operations/${operation.id}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error}
        </div>
      )}

      <Card>
        <h3 className="font-semibold mb-4">Informations générales</h3>
        <div className="space-y-4">
          <Input label="Titre *" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <Textarea
            label="Description des travaux"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Statut"
              value={status}
              onChange={(e) => setStatus(e.target.value as OperationStatus)}
              options={[
                { value: "draft", label: "Prévu (non confirmé)" },
                { value: "planned", label: "Programmé" },
                { value: "active", label: "Démarré" },
                { value: "paused", label: "En pause" },
              ]}
            />
            <Input
              label="Bon de commande"
              value={poNumber}
              onChange={(e) => setPoNumber(e.target.value)}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold mb-4">Localisation</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Bâtiment *"
            value={buildingId}
            onChange={(e) => {
              setBuildingId(e.target.value);
              setFloorId("");
            }}
            placeholder="Sélectionner…"
            options={buildings.map((b) => ({ value: b.id, label: b.name }))}
          />
          <Select
            label="Étage *"
            value={floorId}
            onChange={(e) => setFloorId(e.target.value)}
            placeholder="Sélectionner…"
            options={availableFloors.map((f) => ({ value: f.id, label: f.label }))}
          />
          <Select
            label="Service"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            placeholder="Optionnel"
            options={services.map((s) => ({ value: s.id, label: s.label }))}
          />
          <Input
            label="Précision"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Chambre, couloir…"
          />
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold mb-4">Dates globales</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Input
            label="Début *"
            type="date"
            value={globalStartDate}
            onChange={(e) => setGlobalStartDate(e.target.value)}
            required
          />
          <Input
            label="Heure début"
            type="time"
            value={globalStartTime}
            onChange={(e) => setGlobalStartTime(e.target.value)}
          />
          <Input
            label="Fin *"
            type="date"
            value={globalEndDate}
            onChange={(e) => setGlobalEndDate(e.target.value)}
            required
          />
          <Input
            label="Heure fin"
            type="time"
            value={globalEndTime}
            onChange={(e) => setGlobalEndTime(e.target.value)}
          />
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Lots & entreprises</h3>
          <Button type="button" variant="secondary" size="sm" onClick={addLot}>
            <Plus className="w-4 h-4" />
            Ajouter un lot
          </Button>
        </div>

        {lots.length === 0 && (
          <p className="text-sm text-slate-500">Aucun lot ajouté.</p>
        )}

        <div className="space-y-4">
          {lots.map((lot, idx) => {
            const lotCompanies = companies.filter((c) => c.lotKey === lot.lotKey);
            return (
              <div key={idx} className="p-4 rounded-lg border border-slate-200 bg-slate-50/50">
                <div className="flex items-center justify-between mb-3">
                  <Select
                    value={lot.lotKey}
                    onChange={(e) => {
                      const key = e.target.value as LotKey;
                      const def = companies.find((c) => c.lotKey === key && c.isTitulaire);
                      updateLot(idx, { lotKey: key, companyId: def?.id ?? "" });
                    }}
                    options={LOT_KEYS.map((k) => ({
                      value: k,
                      label: LOT_META[k].label,
                    }))}
                  />
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeLot(idx)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
                <Select
                  label="Entreprise"
                  value={lot.companyId}
                  onChange={(e) => updateLot(idx, { companyId: e.target.value })}
                  options={lotCompanies.map((c) => ({
                    value: c.id,
                    label: `${c.name} (${c.isTitulaire ? "Titulaire" : "Substitut"})`,
                  }))}
                />
                <Textarea
                  label="Description spécifique au lot"
                  value={lot.description}
                  onChange={(e) => updateLot(idx, { description: e.target.value })}
                  className="mt-3"
                />
                <label className="flex items-center gap-2 mt-3 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lot.hasCustomDates}
                    onChange={(e) => updateLot(idx, { hasCustomDates: e.target.checked })}
                    className="rounded"
                  />
                  Dates spécifiques pour ce lot
                </label>
                {lot.hasCustomDates && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                    <Input
                      label="Début"
                      type="date"
                      value={lot.startDate}
                      onChange={(e) => updateLot(idx, { startDate: e.target.value })}
                    />
                    <Input
                      label="Heure"
                      type="time"
                      value={lot.startTime}
                      onChange={(e) => updateLot(idx, { startTime: e.target.value })}
                    />
                    <Input
                      label="Fin"
                      type="date"
                      value={lot.endDate}
                      onChange={(e) => updateLot(idx, { endDate: e.target.value })}
                    />
                    <Input
                      label="Heure"
                      type="time"
                      value={lot.endTime}
                      onChange={(e) => updateLot(idx, { endTime: e.target.value })}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <Textarea label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Card>

      <div className="flex gap-3">
        <Button type="submit" variant="cta">
          {mode === "create" ? "Créer l'opération" : "Enregistrer"}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.back()}>
          Annuler
        </Button>
      </div>
    </form>
  );
}
