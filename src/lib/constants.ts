import type { LotKey, OperationStatus } from "@/types";

// ============================================================
// Statuts d'opération
// ============================================================

export const STATUS_META: Record<
  OperationStatus,
  {
    label: string;
    description: string;
    color: string; // hex
    bgClass: string; // tailwind
    textClass: string;
    borderClass: string;
    dotClass: string;
  }
> = {
  draft: {
    label: "Prévu (non confirmé)",
    description: "Opération prévue, en attente de confirmation",
    color: "#94A3B8",
    bgClass: "bg-slate-100",
    textClass: "text-slate-700",
    borderClass: "border-slate-300",
    dotClass: "bg-slate-400",
  },
  planned: {
    label: "Programmé",
    description: "Opération confirmée et programmée",
    color: "#0891B2",
    bgClass: "bg-primary-50",
    textClass: "text-primary-700",
    borderClass: "border-primary-200",
    dotClass: "bg-primary-500",
  },
  active: {
    label: "Démarré",
    description: "Travaux en cours",
    color: "#059669",
    bgClass: "bg-cta-50",
    textClass: "text-cta-700",
    borderClass: "border-cta-100",
    dotClass: "bg-cta-600",
  },
  paused: {
    label: "En pause",
    description: "Travaux temporairement suspendus",
    color: "#F59E0B",
    bgClass: "bg-amber-50",
    textClass: "text-amber-700",
    borderClass: "border-amber-200",
    dotClass: "bg-amber-500",
  },
};

export const STATUS_ORDER: OperationStatus[] = [
  "draft",
  "planned",
  "active",
  "paused",
];

// Workflow: which statuses can transition to which
export const STATUS_TRANSITIONS: Record<OperationStatus, OperationStatus[]> = {
  draft: ["planned"],
  planned: ["active", "draft"],
  active: ["paused", "planned"],
  paused: ["active", "planned"],
};

// ============================================================
// Lots
// ============================================================

export const LOT_META: Record<
  LotKey,
  { label: string; color: string; icon: string }
> = {
  maconnerie: { label: "Maçonnerie", color: "#A16207", icon: "Brick" },
  platrerie: { label: "Plâtrerie", color: "#CA8A04", icon: "Layers" },
  plomberie: { label: "Plomberie", color: "#0EA5E9", icon: "Droplet" },
  electricite: { label: "Électricité", color: "#EAB308", icon: "Zap" },
  cvc: { label: "CVC (Chauffage/Ventilation/Clim.)", color: "#EF4444", icon: "Wind" },
  peinture: { label: "Peinture", color: "#8B5CF6", icon: "Paintbrush" },
  menuiserie: { label: "Menuiserie", color: "#92400E", icon: "Hammer" },
  sols: { label: "Sols / Revêtements", color: "#10B981", icon: "Grid3x3" },
};

// ============================================================
// Permissions
// ============================================================

export const PERMISSIONS = {
  canCreateOperation: (role: "manager" | "co") => role === "co",
  canEditOperation: (role: "manager" | "co", coId: string, opCoId: string) =>
    role === "co" && coId === opCoId,
  canDeleteOperation: (role: "manager" | "co", coId: string, opCoId: string) =>
    role === "co" && coId === opCoId,
  canChangeStatus: (role: "manager" | "co", coId: string, opCoId: string) =>
    role === "co" && coId === opCoId,
  canViewAllOperations: (role: "manager" | "co") => true, // manager voit tout, CO voit tout aussi mais il est surtout focus sur ses opérations
  canManageSettings: (role: "manager" | "co") => role === "manager",
  canViewWorkload: (role: "manager" | "co") => role === "manager",
} as const;
