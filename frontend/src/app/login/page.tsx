"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "../../lib/api/auth";
import { getUserProfile } from "../../lib/api/users";
import { useSessionStore } from "../../store/session-store";
import { FormField } from "../../components/form-field";
import { ErrorBanner } from "../../components/error-banner";
import { ApiError } from "../../lib/api/client";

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
    <div className="mx-auto max-w-sm">
      <h1 className="text-xl font-bold text-neutral-900">Ingresar</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        {error && <ErrorBanner message={error} />}
        <FormField id="email" name="email" type="email" label="Email" required />
        <FormField id="password" name="password" type="password" label="Contraseña" required />
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-brand-600 px-4 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {submitting ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">
        ¿No tenés cuenta?{" "}
        <Link href="/registro" className="font-medium text-brand-700 hover:underline">
          Registrate
        </Link>
      </p>
    </div>
  );
}
