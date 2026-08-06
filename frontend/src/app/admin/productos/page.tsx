"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getApparelProducts, deleteApparelProduct } from "../../../lib/api/apparel";
import { getTechProducts, deleteTechProduct } from "../../../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../../../lib/product-helpers";
import { useSessionStore } from "../../../store/session-store";
import { AdminProductTable } from "../../../components/admin/admin-product-table";
import { LoadingSpinner } from "../../../components/loading-spinner";
import { ErrorBanner } from "../../../components/error-banner";
import { ApiError } from "../../../lib/api/client";

type Filter = "all" | "apparel" | "tech";

export default function AdminProductsPage() {
  const token = useSessionStore((state) => state.token);
  const [products, setProducts] = useState<ProductSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function load() {
    setError(null);
    try {
      const [apparel, tech] = await Promise.all([getApparelProducts(), getTechProducts()]);
      setProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No pudimos cargar los productos.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(product: ProductSummary) {
    if (!token) return;
    if (!window.confirm(`¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`)) return;

    setDeletingId(product.id);
    setError(null);
    try {
      if (product.type === "apparel") {
        await deleteApparelProduct(product.id, token);
      } else {
        await deleteTechProduct(product.id, token);
      }
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No pudimos eliminar el producto.");
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = useMemo(() => {
    if (!products) return [];
    if (filter === "all") return products;
    return products.filter((product) => product.type === filter);
  }, [products, filter]);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "Todo" },
    { id: "apparel", label: "Ropa" },
    { id: "tech", label: "Tech" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900">Productos</h1>
        <div className="flex gap-2">
          <Link
            href="/admin/productos/nuevo?type=apparel"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            + Ropa
          </Link>
          <Link
            href="/admin/productos/nuevo?type=tech"
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-brand-400"
          >
            + Tech
          </Link>
        </div>
      </div>

      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              filter === tab.id ? "bg-brand-600 text-white" : "border border-neutral-300 bg-white text-neutral-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && <ErrorBanner message={error} />}
      {!error && !products && <LoadingSpinner label="Cargando productos..." />}
      {!error && products && (
        <AdminProductTable products={filtered} onDelete={handleDelete} deletingId={deletingId} />
      )}
    </div>
  );
}
