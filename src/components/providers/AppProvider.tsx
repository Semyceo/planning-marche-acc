"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useAppStore } from "@/store/useAppStore";

export function AppProvider({ children }: { children: ReactNode }) {
  const setHasHydrated = useAppStore((s) => s.setHasHydrated);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsub = useAppStore.persist.onFinishHydration(() => {
      setHasHydrated(true);
      setReady(true);
    });
    useAppStore.persist.rehydrate();
    if (useAppStore.persist.hasHydrated()) {
      setHasHydrated(true);
      setReady(true);
    }
    return unsub;
  }, [setHasHydrated]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          <p className="text-sm text-slate-500">Chargement…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
