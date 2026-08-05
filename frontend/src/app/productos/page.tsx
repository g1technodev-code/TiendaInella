"use client";

import { useEffect, useMemo, useState } from "react";
import { getApparelProducts } from "../../lib/api/apparel";
import { getTechProducts } from "../../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../../lib/product-helpers";
import { ProductGrid } from "../../components/product-grid";
import { LoadingSpinner } from "../../components/loading-spinner";
import { ErrorBanner } from "../../components/error-banner";
import { ApiError } from "../../lib/api/client";

type Filter = "all" | "apparel" | "tech";

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    Promise.all([getApparelProducts(), getTechProducts()])
      .then(([apparel, tech]) => {
        setProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : "No pudimos cargar los productos.");
      });
  }, []);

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
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Productos</h1>
        <div className="mt-4 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                filter === tab.id
                  ? "bg-brand-600 text-white"
                  : "bg-white text-neutral-600 border border-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {error && <ErrorBanner message={error} />}
      {!error && !products && <LoadingSpinner label="Cargando productos..." />}
      {!error && products && <ProductGrid products={filtered} />}
    </div>
  );
}
