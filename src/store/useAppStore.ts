"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AppState,
  Building,
  Floor,
  Operation,
  OperationStatus,
  Service,
} from "@/types";
import { generateSeedData } from "@/data/seed";
import { nowISO, uid } from "@/lib/dates";

type PersistedState = AppState & {
  _hasHydrated: boolean;
};

interface AppActions {
  setHasHydrated: (v: boolean) => void;
  validatePersistedState: () => void;
  setCurrentUser: (userId: string) => void;
  logout: () => void;
  addOperation: (op: Omit<Operation, "id" | "createdAt" | "updatedAt" | "statusHistory">) => string;
  updateOperation: (id: string, patch: Partial<Operation>) => void;
  deleteOperation: (id: string) => void;
  changeStatus: (id: string, status: OperationStatus, comment?: string) => void;
  addBuilding: (name: string, code: string) => string;
  updateBuilding: (id: string, patch: Partial<Building>) => void;
  deleteBuilding: (id: string) => void;
  addFloor: (buildingId: string, label: string) => string;
  updateFloor: (id: string, patch: Partial<Floor>) => void;
  deleteFloor: (id: string) => void;
  addService: (label: string) => string;
  updateService: (id: string, patch: Partial<Service>) => void;
  deleteService: (id: string) => void;
  resetToSeed: () => void;
}

export type AppStore = PersistedState & AppActions;

const seed = generateSeedData();

const initialState: PersistedState = {
  ...seed,
  currentUserId: null,
  _hasHydrated: false,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setHasHydrated: (v) => set({ _hasHydrated: v }),

      validatePersistedState: () => {
        const state = get();
        const hasUsers = state.users.length > 0;
        const userExists =
          state.currentUserId != null &&
          state.users.some((u) => u.id === state.currentUserId);

        if (!hasUsers) {
          const fresh = generateSeedData();
          set({
            ...fresh,
            currentUserId: null,
            _hasHydrated: true,
          });
          return;
        }

        if (state.currentUserId != null && !userExists) {
          set({ currentUserId: null });
        }
      },

      setCurrentUser: (userId) => set({ currentUserId: userId }),

      logout: () => set({ currentUserId: null }),

      addOperation: (op) => {
        const id = uid("op");
        const ts = nowISO();
        const operation: Operation = {
          ...op,
          id,
          createdAt: ts,
          updatedAt: ts,
          statusHistory: [{ status: op.status, at: ts, by: op.createdBy }],
        };
        set((s) => ({ operations: [...s.operations, operation] }));
        return id;
      },

      updateOperation: (id, patch) => {
        set((s) => ({
          operations: s.operations.map((o) =>
            o.id === id ? { ...o, ...patch, updatedAt: nowISO() } : o
          ),
        }));
      },

      deleteOperation: (id) => {
        set((s) => ({
          operations: s.operations.filter((o) => o.id !== id),
        }));
      },

      changeStatus: (id, status, comment) => {
        const userId = get().currentUserId;
        if (!userId) return;
        const ts = nowISO();
        set((s) => ({
          operations: s.operations.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status,
                  updatedAt: ts,
                  statusHistory: [
                    ...o.statusHistory,
                    { status, at: ts, by: userId, comment },
                  ],
                }
              : o
          ),
        }));
      },

      addBuilding: (name, code) => {
        const id = uid("bld");
        set((s) => ({
          buildings: [...s.buildings, { id, name, code }],
        }));
        return id;
      },

      updateBuilding: (id, patch) => {
        set((s) => ({
          buildings: s.buildings.map((b) => (b.id === id ? { ...b, ...patch } : b)),
        }));
      },

      deleteBuilding: (id) => {
        set((s) => ({
          buildings: s.buildings.filter((b) => b.id !== id),
          floors: s.floors.filter((f) => f.buildingId !== id),
        }));
      },

      addFloor: (buildingId, label) => {
        const id = uid("fl");
        set((s) => ({
          floors: [...s.floors, { id, buildingId, label }],
        }));
        return id;
      },

      updateFloor: (id, patch) => {
        set((s) => ({
          floors: s.floors.map((f) => (f.id === id ? { ...f, ...patch } : f)),
        }));
      },

      deleteFloor: (id) => {
        set((s) => ({
          floors: s.floors.filter((f) => f.id !== id),
        }));
      },

      addService: (label) => {
        const id = uid("svc");
        set((s) => ({
          services: [...s.services, { id, label }],
        }));
        return id;
      },

      updateService: (id, patch) => {
        set((s) => ({
          services: s.services.map((sv) => (sv.id === id ? { ...sv, ...patch } : sv)),
        }));
      },

      deleteService: (id) => {
        set((s) => ({
          services: s.services.filter((sv) => sv.id !== id),
        }));
      },

      resetToSeed: () => {
        const fresh = generateSeedData();
        const currentUserId = get().currentUserId;
        set({ ...fresh, currentUserId, _hasHydrated: true });
      },
    }),
    {
      name: "planning-acc-store",
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        users: state.users,
        lots: state.lots,
        companies: state.companies,
        buildings: state.buildings,
        floors: state.floors,
        services: state.services,
        operations: state.operations,
        currentUserId: state.currentUserId,
        seededAt: state.seededAt,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

// Selectors helpers
export const useCurrentUser = () => {
  const users = useAppStore((s) => s.users);
  const currentUserId = useAppStore((s) => s.currentUserId);
  return users.find((u) => u.id === currentUserId) ?? null;
};

export const useHasHydrated = () => useAppStore((s) => s._hasHydrated);
