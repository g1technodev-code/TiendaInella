"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Layers, Sparkles } from "lucide-react";
import { getApparelProducts } from "../../lib/api/apparel";
import { getTechProducts } from "../../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../../lib/product-helpers";
import { ProductGrid } from "../../components/product-grid";
import { ProductCardSkeleton } from "../../components/ui/skeleton";
import { ErrorBanner } from "../../components/error-banner";
import { ApiError } from "../../lib/api/client";

type FilterType = "all" | "apparel" | "tech";
type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialFilter = (searchParams.get("filter") as FilterType) || "all";

  const [products, setProducts] = useState<ProductSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>(initialFilter);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    Promise.all([getApparelProducts(), getTechProducts()])
      .then(([apparel, tech]) => {
        setProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : "No pudimos cargar los productos.");
      });
  }, []);

  const processedProducts = useMemo(() => {
    if (!products) return [];
    
    // 1. Filter
    let result = [...products];
    if (filter !== "all") {
      result = result.filter((p) => p.type === filter);
    }

    // 2. Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.priceFrom - b.priceFrom);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.priceFrom - a.priceFrom);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, filter, sortBy]);

  const tabs: { id: FilterType; label: string }[] = [
    { id: "all", label: "Todos los Productos" },
    { id: "apparel", label: "Moda & Indumentaria" },
    { id: "tech", label: "iPhones & Tech" },
  ];

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl bg-[#111111] border border-[#202020] text-white p-8 sm:p-10 relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] text-neutral-300 text-xs font-semibold mb-3 border border-[#333333]">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Catálogo Oficial
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Catálogo de Productos</h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-2">
            Explorá nuestra colección seleccionada de indumentaria urbana y dispositivos Apple con garantía oficial.
          </p>
        </div>
        <Layers className="absolute -bottom-6 -right-6 w-48 h-48 text-neutral-800/40 pointer-events-none" />
      </div>

      {/* Filter and Controls Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#111111] border border-[#202020] shadow-md">
        {/* Filter Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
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

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 text-xs font-medium text-neutral-400">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Ordenar por:
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-3 py-2 rounded-lg bg-[#181818] text-xs font-semibold text-white border border-[#333333] outline-none focus:border-neutral-500 cursor-pointer"
          >
            <option value="featured">Destacados</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="name-asc">Nombre A - Z</option>
          </select>
        </div>
      </div>

      {/* Item Count Feedback */}
      {processedProducts.length > 0 && (
        <div className="text-xs font-medium text-neutral-400 px-1">
          Mostrando <span className="text-white font-bold">{processedProducts.length}</span> productos
        </div>
      )}

      {/* Error state */}
      {error && <ErrorBanner message={error} />}

      {/* Loading state skeletons */}
      {!error && !products && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <ProductCardSkeleton key={n} />
          ))}
        </div>
      )}

      {/* Product List */}
      {!error && products && <ProductGrid products={processedProducts} />}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-xs">Cargando productos...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
