"use client";

import { useEffect } from "react";
import Link from "next/link";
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
      className="relative flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:border-brand-400"
    >
      🛒 Carrito
      {count > 0 && (
        <span className="ml-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
