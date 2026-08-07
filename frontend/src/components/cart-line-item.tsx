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
    <div className="flex items-center gap-4 py-4 border-b border-neutral-100 last:border-b-0 group">
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200/60 p-1">
        <ProductThumbnail name={item.name} color={item.swatchColor} type={item.type} />
      </div>

      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
          {item.type === "apparel" ? "Moda" : "Tech"}
        </span>
        <h4 className="font-bold text-neutral-900 text-sm truncate">{item.name}</h4>
        <p className="text-xs text-neutral-500 truncate mt-0.5">{item.variantLabel}</p>
        <div className="mt-1 font-black text-neutral-900 text-sm">{formatPrice(item.unitPrice)}</div>
      </div>

      {/* Quantity picker */}
      <div className="flex items-center rounded-xl border border-neutral-200 bg-white p-1 shrink-0">
        <button
          type="button"
          onClick={() => setQuantity(item.id, item.quantity - 1)}
          className="p-1 hover:bg-neutral-100 rounded-lg text-neutral-600 transition-colors"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-8 text-center text-xs font-bold text-neutral-900">{item.quantity}</span>
        <button
          type="button"
          onClick={() => setQuantity(item.id, item.quantity + 1)}
          disabled={item.quantity >= item.stock}
          className="p-1 hover:bg-neutral-100 rounded-lg text-neutral-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Remove Button */}
      <button
        type="button"
        onClick={() => removeItem(item.id)}
        className="p-2 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0"
        title="Quitar producto"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
