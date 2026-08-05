"use client";

import { useEffect } from "react";
import Link from "next/link";
import { selectItemCount, selectSubtotal, useCartStore } from "../../store/cart-store";
import { CartLineItemRow } from "../../components/cart-line-item";
import { CartSummary } from "../../components/cart-summary";
import { EmptyState } from "../../components/empty-state";
import { LoadingSpinner } from "../../components/loading-spinner";
import { ErrorBanner } from "../../components/error-banner";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const loading = useCartStore((state) => state.loading);
  const error = useCartStore((state) => state.error);
  const refresh = useCartStore((state) => state.refresh);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading && items.length === 0) {
    return <LoadingSpinner label="Cargando carrito..." />;
  }

  if (!loading && items.length === 0) {
    return (
      <EmptyState
        title="Tu carrito está vacío"
        description="Agregá productos desde el catálogo para verlos acá."
      />
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-3">
      <div className="sm:col-span-2 rounded-xl border border-neutral-200 bg-white p-5">
        <h1 className="mb-2 text-xl font-bold text-neutral-900">Carrito</h1>
        {error && <ErrorBanner message={error} />}
        {items.map((item) => (
          <CartLineItemRow key={item.id} item={item} />
        ))}
        <Link href="/productos" className="mt-4 inline-block text-sm font-medium text-brand-700 hover:underline">
          ← Seguir comprando
        </Link>
      </div>
      <CartSummary subtotal={selectSubtotal(items)} itemCount={selectItemCount(items)} />
    </div>
  );
}
