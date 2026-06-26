"use client";

import { useRouter } from "next/navigation";
import { Hospital } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";

export default function SelectProfilePage() {
  const users = useAppStore((s) => s.users);
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const router = useRouter();

  const handleSelect = (userId: string) => {
    setCurrentUser(userId);
    router.replace("/dashboard");
  };

  const managers = users.filter((u) => u.role === "manager");
  const cos = users.filter((u) => u.role === "co");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-cta-50/20 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-cta-600 mb-4">
            <Hospital className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900">
            Planning Marché ACC
          </h1>
          <p className="text-slate-500 mt-2">
            Hôpital Saint-Louis — Sélectionnez votre profil
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
            Manager
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {managers.map((u) => (
              <Card
                key={u.id}
                hover
                onClick={() => handleSelect(u.id)}
                className="flex items-center gap-4 cursor-pointer"
              >
                <Avatar initials={u.initials} colorClass={u.avatarColor} size="lg" />
                <div>
                  <p className="font-semibold text-slate-900">
                    {u.firstName} {u.lastName}
                  </p>
                  <p className="text-sm text-slate-500">Manager des opérations</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
            Chargés d&apos;opérations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {cos.map((u) => (
              <Card
                key={u.id}
                hover
                onClick={() => handleSelect(u.id)}
                className="flex items-center gap-4 cursor-pointer"
              >
                <Avatar initials={u.initials} colorClass={u.avatarColor} size="lg" />
                <div>
                  <p className="font-semibold text-slate-900">
                    {u.firstName} {u.lastName}
                  </p>
                  <p className="text-sm text-slate-500">Chargé d&apos;opérations</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
