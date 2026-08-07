"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { selectItemCount, useCartStore } from "../store/cart-store";

export function CartBadge() {
  const items = useCartStore((state) => state.items);
  const refresh = useCartStore((state) => state.refresh);
  const count = selectItemCount(items);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Link
      href="/carrito"
      className="relative flex items-center justify-center p-2.5 sm:px-4 sm:py-2.5 text-sm font-semibold text-neutral-800 bg-neutral-100 hover:bg-neutral-200/80 rounded-xl transition-all active:scale-95 group border border-neutral-200/50"
      aria-label="Ver carrito"
    >
      <ShoppingBag className="w-5 h-5 text-neutral-700 group-hover:text-brand-600 transition-colors" />
      <span className="hidden sm:inline ml-2 text-xs font-semibold">Carrito</span>
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white shadow-md shadow-brand-500/30 animate-in zoom-in">
          {count}
        </span>
      )}
    </Link>
  );
}
