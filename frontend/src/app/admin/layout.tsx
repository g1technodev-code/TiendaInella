"use client";

import Link from "next/link";
import { useSessionStore } from "../../store/session-store";
import { EmptyState } from "../../components/empty-state";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const role = useSessionStore((state) => state.role);

  if (role !== "admin") {
    return (
      <div className="flex flex-col items-center gap-4">
        <EmptyState
          title="Acceso restringido"
          description="Esta sección es solo para administradores."
        />
        <Link href="/login" className="text-sm font-medium text-brand-700 hover:underline">
          Ingresar
        </Link>
      </div>
    );
  }

  return <div>{children}</div>;
}
