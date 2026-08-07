"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, ArrowRight } from "lucide-react";
import { ProductSummary } from "../lib/product-helpers";
import { formatPrice } from "../lib/format";
import { ProductThumbnail } from "./product-thumbnail";
import { Badge } from "./ui/badge";

export function ProductCard({ product }: { product: ProductSummary }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="group relative flex flex-col rounded-xl bg-[#111111] border border-[#202020] p-3 shadow-lg hover:shadow-2xl hover:border-[#333333] transition-all duration-300 hover:-translate-y-1">
      {/* Product Image Container */}
      <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#181818] border border-[#202020]">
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
          {product.badge === "Oferta" && <Badge variant="sale">OFERTA</Badge>}
          {product.badge === "Bestseller" && <Badge variant="bestseller">DESTACADO</Badge>}
          {product.badge === "Nuevo" && <Badge variant="new">NUEVO</Badge>}
        </div>

        {/* Wishlist Heart Button overlay */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md transition-all border border-[#333333] ${
            isWishlisted
              ? "bg-[#202020] text-rose-400"
              : "bg-[#111111]/80 text-neutral-400 hover:bg-[#202020] hover:text-white"
          }`}
          aria-label="Guardar en favoritos"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Stock Badge */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-[#0A0A0A]/70 backdrop-blur-[2px] flex items-center justify-center z-10">
            <Badge variant="outOfStock">Agotado</Badge>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="mt-3 flex flex-1 flex-col justify-between">
        <div>
          {/* Subtitle / Brand & Stock info */}
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-bold text-neutral-400 uppercase tracking-widest text-[10px]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-amber-400 font-bold text-[11px]">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>

          {/* Title */}
          <Link href={`/productos/${product.type}/${product.id}`}>
            <h3 className="font-medium text-white group-hover:text-neutral-300 line-clamp-2 text-sm leading-snug transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Action */}
        <div className="mt-3 pt-3 border-t border-[#181818] flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-semibold text-neutral-400 tracking-wider">Precio</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-white">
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
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#181818] hover:bg-[#202020] text-neutral-200 hover:text-white font-medium text-xs border border-[#333333] transition-all duration-200 shrink-0"
          >
            <span>Ver</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
