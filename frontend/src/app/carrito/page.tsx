"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { selectItemCount, selectSubtotal, useCartStore } from "../../store/cart-store";
import { CartLineItemRow } from "../../components/cart-line-item";
import { CartSummary } from "../../components/cart-summary";
import { EmptyState } from "../../components/empty-state";
import { LoadingSpinner } from "../../components/loading-spinner";
import { ErrorBanner } from "../../components/error-banner";
import { getApparelProducts } from "../../lib/api/apparel";
import { apparelToSummary, ProductSummary } from "../../lib/product-helpers";
import { ProductGrid } from "../../components/product-grid";
import { Button } from "../../components/ui/button";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const loading = useCartStore((state) => state.loading);
  const error = useCartStore((state) => state.error);
  const refresh = useCartStore((state) => state.refresh);
  const [recommended, setRecommended] = useState<ProductSummary[]>([]);

  useEffect(() => {
    refresh();
    getApparelProducts()
      .then((list) => setRecommended(list.slice(0, 4).map(apparelToSummary)))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading && items.length === 0) {
    return <LoadingSpinner label="Cargando tu carrito..." />;
  }

  if (!loading && items.length === 0) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-center">
        <EmptyState
          title="Tu carrito está vacío"
          description="Explorá nuestro catálogo para encontrar indumentaria y tecnología con el mejor diseño."
        />
        <div className="mt-6">
          <Link href="/productos">
            <Button size="lg" className="font-semibold bg-white text-black hover:bg-neutral-200">
              Explorar productos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#202020] pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Tu Carrito de Compras</h1>
          <p className="text-xs text-neutral-400 mt-0.5">
            Revisá tus productos antes de proceder al pago
          </p>
        </div>
        <Link href="/productos" className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Seguir comprando
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Items */}
        <div className="lg:col-span-8 flex flex-col gap-4 rounded-xl bg-[#111111] border border-[#202020] p-6 shadow-md">
          {error && <ErrorBanner message={error} />}

          <div className="divide-y divide-[#181818]">
            {items.map((item) => (
              <CartLineItemRow key={item.id} item={item} />
            ))}
          </div>

          <div className="pt-4 border-t border-[#181818] flex justify-between items-center">
            <Link href="/productos" className="flex items-center gap-1 text-xs font-semibold text-neutral-400 hover:text-white">
              <ArrowLeft className="w-4 h-4" /> Agregar más productos
            </Link>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4">
          <CartSummary subtotal={selectSubtotal(items)} itemCount={selectItemCount(items)} />
        </div>
      </div>

      {/* Recommended Products */}
      {recommended.length > 0 && (
        <section className="pt-8 border-t border-[#202020]">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl font-bold text-white">Productos Sugeridos</h3>
          </div>
          <ProductGrid products={recommended} />
        </section>
      )}
    </div>
  );
}
