"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Package, Smartphone, Shirt } from "lucide-react";
import { getApparelProducts, deleteApparelProduct } from "../../../lib/api/apparel";
import { getTechProducts, deleteTechProduct } from "../../../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../../../lib/product-helpers";
import { useSessionStore } from "../../../store/session-store";
import { AdminProductTable } from "../../../components/admin/admin-product-table";
import { LoadingSpinner } from "../../../components/loading-spinner";
import { ErrorBanner } from "../../../components/error-banner";
import { ApiError } from "../../../lib/api/client";
import { Button } from "../../../components/ui/button";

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
    { id: "all", label: "Todos los productos" },
    { id: "apparel", label: "Moda & Ropa" },
    { id: "tech", label: "iPhones & Tech" },
  ];

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#202020] pb-6">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Gestión de Productos</h1>
          <p className="text-xs text-neutral-400 mt-1">Crear, editar o eliminar productos e inventario</p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin/productos/nuevo?type=apparel">
            <Button size="sm" className="bg-white text-black hover:bg-neutral-200 font-semibold">
              <Plus className="w-4 h-4 mr-1" /> Nuevo Ropa
            </Button>
          </Link>
          <Link href="/admin/productos/nuevo?type=tech">
            <Button size="sm" variant="outline" className="border-[#333333] bg-[#181818] text-white hover:bg-[#202020] font-semibold">
              <Plus className="w-4 h-4 mr-1" /> Nuevo Tech
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
              filter === tab.id
                ? "bg-[#181818] text-white border-[#333333]"
                : "bg-[#111111] text-neutral-400 border-transparent hover:text-white"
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
