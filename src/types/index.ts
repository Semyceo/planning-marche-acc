// ============================================================
// Domain types — Planning Marché Accord-Cadre
// Hôpital Saint-Louis
// ============================================================

export type UserRole = "manager" | "co";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  email: string;
  phone?: string;
  avatarColor: string; // tailwind gradient class for avatar
  initials: string;
}

// Lots métier de l'accord-cadre (8 lots standards bâtiment)
export const LOT_KEYS = [
  "maconnerie",
  "platrerie",
  "plomberie",
  "electricite",
  "cvc",
  "peinture",
  "menuiserie",
  "sols",
] as const;

export type LotKey = (typeof LOT_KEYS)[number];

export interface Lot {
  key: LotKey;
  label: string;
  color: string; // hex for calendar rendering
  icon: string; // lucide icon name
}

// Entreprises titulaires (ou substituts) de l'accord-cadre par lot
export interface Company {
  id: string;
  name: string;
  lotKey: LotKey;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  isTitulaire: boolean; // true = titulaire, false = substitut
}

// Localisations préconfigurées (menus déroulants)
export interface Building {
  id: string;
  name: string;
  code: string;
}

export interface Floor {
  id: string;
  buildingId: string;
  label: string; // "RDC", "R+1", "Sous-sol"...
}

export interface Service {
  id: string;
  label: string; // "Réanimation", "Chirurgie A", "Urgences"...
}

export interface Location {
  buildingId: string;
  floorId: string;
  serviceId: string | null;
  detail: string; // free text precision: "Chambre 204", "Couloir nord"...
}

export type OperationStatus =
  | "draft" // Prévu non confirmé
  | "planned" // Programmé (confirmé)
  | "active" // Démarré
  | "paused"; // En pause

export interface OperationLotAssignment {
  lotKey: LotKey;
  companyId: string;
  description: string; // description spécifique au lot (optionnelle)
  startDate: string; // ISO date — si dates spécifiques par lot
  endDate: string; // ISO date
  hasCustomDates: boolean; // false = utilise les dates globales de l'opération
}

export interface Operation {
  id: string;
  reference: string; // "ACC-2026-001"
  title: string;
  description: string; // description des travaux globaux
  status: OperationStatus;
  coId: string; // chargé d'opérations responsable
  location: Location;
  // Dates globales (par défaut pour tous les lots)
  globalStartDate: string; // ISO datetime
  globalEndDate: string; // ISO datetime
  // Affectations par lot
  lots: OperationLotAssignment[];
  // Métadonnées
  poNumber?: string; // bon de commande
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string; // user id
  statusHistory: StatusEvent[];
}

export interface StatusEvent {
  status: OperationStatus;
  at: string; // ISO datetime
  by: string; // user id
  comment?: string;
}

export interface AppState {
  users: User[];
  lots: Lot[];
  companies: Company[];
  buildings: Building[];
  floors: Floor[];
  services: Service[];
  operations: Operation[];
  currentUserId: string | null;
  seededAt: string;
}
