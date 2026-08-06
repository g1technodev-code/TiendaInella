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
import { BlurFade } from "../components/magicui/blur-fade";
import { ShimmerButton } from "../components/magicui/shimmer-button";
import { AnimatedGradientText } from "../components/magicui/animated-gradient-text";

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
      <BlurFade>
        <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 px-8 py-12 text-white">
          <AnimatedGradientText className="text-xs uppercase tracking-wide">
            Nueva colección
          </AnimatedGradientText>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Ropa y tecnología, en un solo lugar</h1>
          <p className="mt-2 max-w-xl text-brand-100">
            Encontrá prendas y iPhones seleccionados, con envío a todo el país.
          </p>
          <Link href="/productos" className="mt-6 inline-block">
            <ShimmerButton background="#ffffff" shimmerColor="rgba(124,58,237,0.5)" className="text-brand-700">
              Ver catálogo completo
            </ShimmerButton>
          </Link>
        </section>
      </BlurFade>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-neutral-900">Destacados</h2>
        {error && <ErrorBanner message={error} />}
        {!error && !products && <LoadingSpinner label="Cargando productos..." />}
        {!error && products && <ProductGrid products={products.slice(0, 8)} />}
      </section>
    </div>
  );
}
