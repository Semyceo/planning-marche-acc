"use client";

import { useRouter } from "next/navigation";
import { LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useAppStore, useCurrentUser } from "@/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export function Topbar({ title, subtitle }: TopbarProps) {
  const user = useCurrentUser();
  const users = useAppStore((s) => s.users);
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const logout = useAppStore((s) => s.logout);
  const router = useRouter();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const handleSwitch = (userId: string) => {
    setCurrentUser(userId);
    setOpen(false);
    router.push("/dashboard");
  };

  const handleLogout = () => {
    logout();
    router.push("/select-profile");
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 lg:px-8 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="pl-12 lg:pl-0">
          <h1 className="text-xl font-display font-semibold text-slate-900">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 border border-slate-200 cursor-pointer transition-colors"
          >
            <Avatar initials={user.initials} colorClass={user.avatarColor} size="sm" />
            <div className="text-left hidden sm:block">
              <p className="text-sm font-medium text-slate-900">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-slate-500">
                {user.role === "manager" ? "Manager" : "Chargé d'opérations"}
              </p>
            </div>
            <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", open && "rotate-180")} />
          </button>

          {open && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl border border-slate-200 shadow-card z-50 py-2 animate-fade-in">
                <p className="px-4 py-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
                  Changer de profil
                </p>
                {users.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => handleSwitch(u.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-slate-50 cursor-pointer",
                      u.id === user.id && "bg-primary-50"
                    )}
                  >
                    <Avatar initials={u.initials} colorClass={u.avatarColor} size="sm" />
                    <div className="text-left">
                      <p className="font-medium">{u.firstName} {u.lastName}</p>
                      <p className="text-xs text-slate-500">
                        {u.role === "manager" ? "Manager" : "CO"}
                      </p>
                    </div>
                  </button>
                ))}
                <hr className="my-2 border-slate-100" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Quitter
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
