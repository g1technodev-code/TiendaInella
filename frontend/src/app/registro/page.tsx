"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "../../lib/api/auth";
import { useSessionStore } from "../../store/session-store";
import { FormField } from "../../components/form-field";
import { ErrorBanner } from "../../components/error-banner";
import { ApiError } from "../../lib/api/client";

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
    <div className="mx-auto max-w-sm">
      <h1 className="text-xl font-bold text-neutral-900">Crear cuenta</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        {error && <ErrorBanner message={error} />}
        <FormField id="fullName" name="fullName" label="Nombre completo" required />
        <FormField id="email" name="email" type="email" label="Email" required />
        <FormField id="password" name="password" type="password" label="Contraseña" required minLength={6} />
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-brand-600 px-4 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {submitting ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">
        ¿Ya tenés cuenta?{" "}
        <Link href="/login" className="font-medium text-brand-700 hover:underline">
          Ingresá
        </Link>
      </p>
    </div>
  );
}
