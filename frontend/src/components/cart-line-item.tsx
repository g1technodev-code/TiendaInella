"use client";

import { Trash2, Minus, Plus } from "lucide-react";
import { CartLineItem } from "../lib/types/cart";
import { formatPrice } from "../lib/format";
import { useCartStore } from "../store/cart-store";
import { ProductThumbnail } from "./product-thumbnail";

export function CartLineItemRow({ item }: { item: CartLineItem }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-b border-[#181818] last:border-b-0 group">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-[#181818] shrink-0 border border-[#202020] p-1">
          <ProductThumbnail name={item.name} color={item.swatchColor} type={item.type} />
        </div>

        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            {item.type === "apparel" ? "Moda" : "Tech"}
          </span>
          <h4 className="font-semibold text-white text-xs sm:text-sm truncate">{item.name}</h4>
          <p className="text-[11px] text-neutral-400 truncate mt-0.5">{item.variantLabel}</p>
          <div className="mt-1 font-bold text-white text-xs sm:text-sm">{formatPrice(item.unitPrice)}</div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#181818]/60">
        {/* Quantity picker */}
        <div className="flex items-center rounded-lg border border-[#333333] bg-[#181818] p-1 shrink-0">
          <button
            type="button"
            onClick={() => setQuantity(item.id, item.quantity - 1)}
            className="p-1 hover:bg-[#202020] rounded text-neutral-300 transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-7 sm:w-8 text-center text-xs font-bold text-white">{item.quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= item.stock}
            className="p-1 hover:bg-[#202020] rounded text-neutral-300 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-bold text-white text-xs sm:text-sm sm:hidden">
            Subtotal: {formatPrice(item.unitPrice * item.quantity)}
          </span>

          {/* Remove Button */}
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="p-2 text-neutral-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors shrink-0"
            title="Quitar producto"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
