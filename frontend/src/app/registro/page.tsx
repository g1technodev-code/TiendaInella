"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { register } from "../../lib/api/auth";
import { useSessionStore } from "../../store/session-store";
import { FormField } from "../../components/form-field";
import { ErrorBanner } from "../../components/error-banner";
import { ApiError } from "../../lib/api/client";
import { Button } from "../../components/ui/button";

export default function RegisterPage() {
  const router = useRouter();
  const setSession = useSessionStore((state) => state.setSession);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("fullName"));

    try {
      const result = await register({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
        fullName,
      });
      setSession({ ...result, fullName });
      router.push("/");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo crear la cuenta.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-xl bg-[#111111] border border-[#202020] p-8 shadow-2xl flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#333333] flex items-center justify-center text-white">
            <UserPlus className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Crear Cuenta</h1>
          <p className="text-xs text-neutral-400">
            Registrate para guardar tus compras y acelerar tus pedidos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && <ErrorBanner message={error} />}
          
          <FormField
            id="fullName"
            name="fullName"
            label="Nombre y Apellido completo"
            placeholder="Ej: Juan Pérez"
            required
          />

          <FormField
            id="email"
            name="email"
            type="email"
            label="Correo Electrónico"
            placeholder="ejemplo@correo.com"
            required
          />

          <FormField
            id="password"
            name="password"
            type="password"
            label="Contraseña"
            placeholder="Mínimo 6 caracteres"
            required
            minLength={6}
          />

          <Button
            type="submit"
            isLoading={submitting}
            className="w-full font-semibold bg-white text-black hover:bg-neutral-200 py-3 mt-2"
          >
            Registrarme en INLA
          </Button>
        </form>

        <div className="border-t border-[#181818] pt-4 text-center text-xs text-neutral-400">
          ¿Ya tenés una cuenta?{" "}
          <Link href="/login" className="font-semibold text-white hover:underline">
            Ingresá acá
          </Link>
        </div>
      </div>
    </div>
  );
}
