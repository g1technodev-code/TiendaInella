"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, Lock, Mail } from "lucide-react";
import { login } from "../../lib/api/auth";
import { getUserProfile } from "../../lib/api/users";
import { useSessionStore } from "../../store/session-store";
import { FormField } from "../../components/form-field";
import { ErrorBanner } from "../../components/error-banner";
import { ApiError } from "../../lib/api/client";
import { Button } from "../../components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const setSession = useSessionStore((state) => state.setSession);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const result = await login({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });

      const profile = await getUserProfile(result.userId, result.token).catch(() => null);
      setSession({ ...result, fullName: profile?.fullName });
      router.push("/");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo iniciar sesión.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-xl bg-[#111111] border border-[#202020] p-8 shadow-2xl flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#333333] flex items-center justify-center text-white">
            <LogIn className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Iniciar Sesión</h1>
          <p className="text-xs text-neutral-400">
            Ingresá tus credenciales para administrar tus compras y accesos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && <ErrorBanner message={error} />}
          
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
            placeholder="••••••••"
            required
          />

          <Button
            type="submit"
            isLoading={submitting}
            className="w-full font-semibold bg-white text-black hover:bg-neutral-200 py-3 mt-2"
          >
            Ingresar a la Cuenta
          </Button>
        </form>

        <div className="border-t border-[#181818] pt-4 text-center text-xs text-neutral-400">
          ¿No tenés cuenta aún?{" "}
          <Link href="/registro" className="font-semibold text-white hover:underline">
            Registrate acá
          </Link>
        </div>
      </div>
    </div>
  );
}
