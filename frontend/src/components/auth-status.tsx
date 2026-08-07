"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogOut, ShieldCheck, UserCheck } from "lucide-react";
import { useSessionStore } from "../store/session-store";

export function AuthStatus() {
  const router = useRouter();
  const token = useSessionStore((state) => state.token);
  const fullName = useSessionStore((state) => state.fullName);
  const role = useSessionStore((state) => state.role);
  const clearSession = useSessionStore((state) => state.clearSession);

  if (!token) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-brand-600 px-3 py-2 rounded-xl hover:bg-neutral-100 transition-colors"
      >
        <User className="w-4 h-4 text-neutral-500" />
        <span className="hidden sm:inline">Ingresar</span>
      </Link>
    );
  }

  function handleLogout() {
    clearSession();
    router.push("/");
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 bg-neutral-100/80 px-3 py-1.5 rounded-xl text-xs font-semibold text-neutral-800 border border-neutral-200/60">
        <UserCheck className="w-4 h-4 text-brand-600 shrink-0" />
        <span className="max-w-[120px] truncate">{fullName ?? "Usuario"}</span>
        {role === "admin" && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3" /> admin
          </span>
        )}
      </div>

      {role === "admin" && (
        <Link
          href="/admin"
          className="text-xs font-bold text-brand-700 hover:text-brand-800 bg-brand-50 px-2.5 py-1.5 rounded-xl border border-brand-200 hover:bg-brand-100 transition-colors"
        >
          Panel
        </Link>
      )}

      <button
        type="button"
        onClick={handleLogout}
        title="Cerrar sesión"
        className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
      >
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  );
}
