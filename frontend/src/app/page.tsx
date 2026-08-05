"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getApparelProducts } from "../lib/api/apparel";
import { getTechProducts } from "../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../lib/product-helpers";
import { ProductGrid } from "../components/product-grid";
import { LoadingSpinner } from "../components/loading-spinner";
import { ErrorBanner } from "../components/error-banner";
import { ApiError } from "../lib/api/client";

export default function HomePage() {
  const [products, setProducts] = useState<ProductSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getApparelProducts(), getTechProducts()])
      .then(([apparel, tech]) => {
        setProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : "No pudimos cargar los productos.");
      });
  }, []);

  return (
    <div className="flex flex-col gap-10">
      <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 px-8 py-12 text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">Ropa y tecnología, en un solo lugar</h1>
        <p className="mt-2 max-w-xl text-brand-100">
          Encontrá prendas y iPhones seleccionados, con envío a todo el país.
        </p>
        <Link
          href="/productos"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-medium text-brand-700 hover:bg-brand-50"
        >
          Ver catálogo completo
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-neutral-900">Destacados</h2>
        {error && <ErrorBanner message={error} />}
        {!error && !products && <LoadingSpinner label="Cargando productos..." />}
        {!error && products && <ProductGrid products={products.slice(0, 8)} />}
      </section>
    </div>
  );
}
