import Link from "next/link";

export default function AdminHomePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-neutral-900">Panel de administración</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/productos"
          className="rounded-xl border border-neutral-200 bg-white p-6 hover:border-brand-400 hover:shadow-sm"
        >
          <h2 className="font-semibold text-neutral-900">Productos</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Crear, editar y eliminar productos de ropa y tecnología, con sus variantes e imágenes.
          </p>
        </Link>
      </div>
    </div>
  );
}
