"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { OperationForm } from "@/components/operations/OperationForm";
import { useCurrentUser } from "@/store/useAppStore";
import { PERMISSIONS } from "@/lib/constants";

export default function NewOperationPage() {
  const user = useCurrentUser();
  const router = useRouter();

  useEffect(() => {
    if (user && !PERMISSIONS.canCreateOperation(user.role)) {
      router.replace("/operations");
    }
  }, [user, router]);

  if (!user || !PERMISSIONS.canCreateOperation(user.role)) return null;

  return (
    <AppShell title="Nouvelle opération" subtitle="Créer une intervention">
      <OperationForm mode="create" />
    </AppShell>
  );
}
