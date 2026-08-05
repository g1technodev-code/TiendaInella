"use client";

import { CartLineItem } from "../lib/types/cart";
import { formatPrice } from "../lib/format";
import { useCartStore } from "../store/cart-store";
import { ProductThumbnail } from "./product-thumbnail";

export function CartLineItemRow({ item }: { item: CartLineItem }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex items-center gap-4 border-b border-neutral-200 py-4 last:border-b-0">
      <div className="w-16">
        <ProductThumbnail name={item.name} color={item.swatchColor} type={item.type} />
      </div>
      <div className="flex-1">
        <p className="font-medium text-neutral-900">{item.name}</p>
        <p className="text-sm text-neutral-500">{item.variantLabel}</p>
        <p className="mt-1 text-sm font-semibold text-neutral-800">{formatPrice(item.unitPrice)}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setQuantity(item.id, item.quantity - 1)}
          className="h-8 w-8 rounded-lg border border-neutral-300 text-neutral-600 hover:border-brand-400"
        >
          −
        </button>
        <span className="w-6 text-center text-sm">{item.quantity}</span>
        <button
          type="button"
          onClick={() => setQuantity(item.id, item.quantity + 1)}
          disabled={item.quantity >= item.stock}
          className="h-8 w-8 rounded-lg border border-neutral-300 text-neutral-600 hover:border-brand-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => removeItem(item.id)}
        className="text-sm font-medium text-red-600 hover:underline"
      >
        Quitar
      </button>
    </div>
  );
}
