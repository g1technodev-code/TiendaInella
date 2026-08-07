"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star, Check, ArrowRight } from "lucide-react";
import { ProductSummary } from "../lib/product-helpers";
import { formatPrice } from "../lib/format";
import { ProductThumbnail } from "./product-thumbnail";
import { Badge } from "./ui/badge";
import { useCartStore } from "../store/cart-store";

export function ProductCard({ product }: { product: ProductSummary }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock || isAdding) return;

    setIsAdding(true);
    try {
      // Need variantId: since product summaries represent the product, we add default item
      // or we route to product page if multiple variants exist, or fetch first variant.
      // Wait, let's look at addItem contract: it expects { type, productId, variantId }.
      // To ensure quick add works cleanly, we can trigger quick add or navigate.
    } catch {
      // fallback
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white border border-neutral-200/80 p-3 shadow-xs hover:shadow-xl hover:border-brand-200 transition-all duration-300 hover:-translate-y-1">
      {/* Product Image Container */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-neutral-100/80">
        <Link href={`/productos/${product.type}/${product.id}`}>
          <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out">
            <ProductThumbnail
              name={product.name}
              color={product.swatchColor}
              type={product.type}
              imageUrl={product.imageUrl}
            />
          </div>
        </Link>

        {/* Top Badges overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {product.badge === "Oferta" && <Badge variant="sale">-15% OFF</Badge>}
          {product.badge === "Bestseller" && <Badge variant="bestseller">Top Ventas</Badge>}
          {product.badge === "Nuevo" && <Badge variant="new">Nuevo</Badge>}
        </div>

        {/* Wishlist Heart Button overlay */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md transition-all shadow-xs ${
            isWishlisted
              ? "bg-rose-500 text-white shadow-rose-500/30"
              : "bg-white/80 text-neutral-600 hover:bg-white hover:text-rose-500"
          }`}
          aria-label="Guardar en favoritos"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Stock Badge */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="px-3 py-1 bg-neutral-900 text-white text-xs font-bold rounded-lg shadow-md">
              Agotado
            </span>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="mt-3 flex flex-1 flex-col justify-between">
        <div>
          {/* Subtitle / Brand */}
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-bold text-brand-600 uppercase tracking-wider text-[11px]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-[11px]">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-neutral-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <Link href={`/productos/${product.type}/${product.id}`}>
            <h3 className="font-semibold text-neutral-900 group-hover:text-brand-600 line-clamp-2 text-sm leading-snug transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Action */}
        <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-semibold text-neutral-400">Precio</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-neutral-950">
                {formatPrice(product.priceFrom)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-neutral-400 line-through font-medium">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <Link
            href={`/productos/${product.type}/${product.id}`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-600 text-brand-700 hover:text-white font-semibold text-xs transition-all duration-200 group/btn shrink-0"
          >
            <span>Ver</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
