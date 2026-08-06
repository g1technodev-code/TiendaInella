"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSessionStore } from "../store/session-store";

export function AuthStatus() {
  const router = useRouter();
  const token = useSessionStore((state) => state.token);
  const fullName = useSessionStore((state) => state.fullName);
  const role = useSessionStore((state) => state.role);
  const clearSession = useSessionStore((state) => state.clearSession);

  if (!token) {
    return (
      <Link href="/login" className="hover:text-brand-700">
        Ingresar
      </Link>
    );
  }

  function handleLogout() {
    clearSession();
    router.push("/");
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-neutral-700">
        Hola, {fullName ?? "cliente"}
        {role === "admin" && (
          <span className="ml-1 rounded bg-brand-100 px-1.5 py-0.5 text-xs font-semibold text-brand-700">
            admin
          </span>
        )}
      </span>
      {role === "admin" && (
        <Link href="/admin" className="hover:text-brand-700">
          Admin
        </Link>
      )}
      <button type="button" onClick={handleLogout} className="hover:text-brand-700">
        Salir
      </button>
    </div>
  );
}
