"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser, useHasHydrated } from "@/store/useAppStore";

function AuthLoadingOverlay() {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-50">
      <div className="w-8 h-8 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const user = useCurrentUser();
  const hasHydrated = useHasHydrated();
  const router = useRouter();

  useEffect(() => {
    if (hasHydrated && !user) {
      router.replace("/select-profile");
    }
  }, [user, hasHydrated, router]);

  return (
    <>
      {children}
      {hasHydrated && !user && <AuthLoadingOverlay />}
    </>
  );
}
