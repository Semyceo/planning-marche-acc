"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { PERMISSIONS } from "@/lib/constants";
import { useToast } from "@/components/ui/Toaster";
import { Plus, Trash2, RotateCcw, Building2, Layers, Stethoscope } from "lucide-react";

export default function SettingsPage() {
  const user = useCurrentUser();
  const buildings = useAppStore((s) => s.buildings);
  const floors = useAppStore((s) => s.floors);
  const services = useAppStore((s) => s.services);
  const seededAt = useAppStore((s) => s.seededAt);
  const addBuilding = useAppStore((s) => s.addBuilding);
  const deleteBuilding = useAppStore((s) => s.deleteBuilding);
  const addFloor = useAppStore((s) => s.addFloor);
  const deleteFloor = useAppStore((s) => s.deleteFloor);
  const addService = useAppStore((s) => s.addService);
  const deleteService = useAppStore((s) => s.deleteService);
  const resetToSeed = useAppStore((s) => s.resetToSeed);
  const { toast } = useToast();

  const [resetModal, setResetModal] = useState(false);
  const [newBuilding, setNewBuilding] = useState({ name: "", code: "" });
  const [newFloor, setNewFloor] = useState({ buildingId: "", label: "" });
  const [newService, setNewService] = useState("");

  if (!user) return null;

  const canManage = PERMISSIONS.canManageSettings(user.role);

  const handleAddBuilding = () => {
    if (!newBuilding.name || !newBuilding.code) return;
    addBuilding(newBuilding.name, newBuilding.code);
    setNewBuilding({ name: "", code: "" });
    toast("Bâtiment ajouté", "success");
  };

  const handleAddFloor = () => {
    if (!newFloor.buildingId || !newFloor.label) return;
    addFloor(newFloor.buildingId, newFloor.label);
    setNewFloor({ buildingId: "", label: "" });
    toast("Étage ajouté", "success");
  };

  const handleAddService = () => {
    if (!newService) return;
    addService(newService);
    setNewService("");
    toast("Service ajouté", "success");
  };

  const handleReset = () => {
    resetToSeed();
    setResetModal(false);
    toast("Données réinitialisées", "success");
  };

  return (
    <AppShell title="Paramètres" subtitle="Configuration et données">
      <div className="max-w-3xl space-y-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Données de démonstration</h3>
              <p className="text-sm text-slate-500 mt-1">
                Dernière initialisation : {new Date(seededAt).toLocaleString("fr-FR")}
              </p>
            </div>
            <Button variant="danger" size="sm" onClick={() => setResetModal(true)}>
              <RotateCcw className="w-4 h-4" />
              Réinitialiser
            </Button>
          </div>
        </Card>

        {canManage && (
          <>
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold">Bâtiments</h3>
              </div>
              <div className="space-y-2 mb-4">
                {buildings.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-50"
                  >
                    <span className="text-sm">
                      {b.name} <span className="text-slate-400">({b.code})</span>
                    </span>
                    <button
                      onClick={() => deleteBuilding(b.id)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Nom"
                  value={newBuilding.name}
                  onChange={(e) => setNewBuilding({ ...newBuilding, name: e.target.value })}
                />
                <Input
                  placeholder="Code"
                  value={newBuilding.code}
                  onChange={(e) => setNewBuilding({ ...newBuilding, code: e.target.value })}
                />
                <Button variant="secondary" onClick={handleAddBuilding}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold">Étages</h3>
              </div>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {floors.map((f) => {
                  const bld = buildings.find((b) => b.id === f.buildingId);
                  return (
                    <div
                      key={f.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-50"
                    >
                      <span className="text-sm">
                        {bld?.name} — {f.label}
                      </span>
                      <button
                        onClick={() => deleteFloor(f.id)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <Select
                  placeholder="Bâtiment"
                  value={newFloor.buildingId}
                  onChange={(e) => setNewFloor({ ...newFloor, buildingId: e.target.value })}
                  options={buildings.map((b) => ({ value: b.id, label: b.name }))}
                />
                <Input
                  placeholder="Label (RDC, R+1…)"
                  value={newFloor.label}
                  onChange={(e) => setNewFloor({ ...newFloor, label: e.target.value })}
                />
                <Button variant="secondary" onClick={handleAddFloor}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Stethoscope className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold">Services</h3>
              </div>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {services.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-50"
                  >
                    <span className="text-sm">{s.label}</span>
                    <button
                      onClick={() => deleteService(s.id)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Nom du service"
                  value={newService}
                  onChange={(e) => setNewService(e.target.value)}
                  className="flex-1"
                />
                <Button variant="secondary" onClick={handleAddService}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </>
        )}

        {!canManage && (
          <Card>
            <p className="text-slate-500 text-sm">
              Seul le manager peut modifier la configuration des bâtiments, étages et services.
              Vous pouvez toutefois réinitialiser les données de démonstration.
            </p>
          </Card>
        )}
      </div>

      <Modal open={resetModal} onClose={() => setResetModal(false)} title="Réinitialiser les données">
        <p className="text-slate-600 mb-4">
          Cette action va restaurer toutes les données de démonstration (opérations, bâtiments, etc.).
          Vos modifications seront perdues.
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={handleReset}>Réinitialiser</Button>
          <Button variant="secondary" onClick={() => setResetModal(false)}>Annuler</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
