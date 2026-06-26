"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useAppStore } from "@/store/useAppStore";

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        <p className="text-sm text-slate-500">Chargement…</p>
      </div>
    </div>
  );
}

export function AppProvider({ children }: { children: ReactNode }) {
  const setHasHydrated = useAppStore((s) => s.setHasHydrated);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      useAppStore.getState().validatePersistedState();
      setHasHydrated(true);
      setReady(true);
    };

    const unsub = useAppStore.persist.onFinishHydration(finish);

    if (useAppStore.persist.hasHydrated()) {
      finish();
      return unsub;
    }

    void Promise.resolve(useAppStore.persist.rehydrate()).then(finish).catch(finish);

    return unsub;
  }, [setHasHydrated]);

  return (
    <>
      {children}
      {!ready && <LoadingScreen />}
    </>
  );
}
