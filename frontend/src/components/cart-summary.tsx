import Link from "next/link";
import { formatPrice } from "../lib/format";

interface CartSummaryProps {
  subtotal: number;
  itemCount: number;
  checkoutHref?: string;
}

export function CartSummary({ subtotal, itemCount, checkoutHref = "/checkout" }: CartSummaryProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5">
      <h2 className="font-semibold text-neutral-900">Resumen</h2>
      <div className="mt-3 flex justify-between text-sm text-neutral-600">
        <span>Productos ({itemCount})</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="mt-1 flex justify-between text-sm text-neutral-500">
        <span>Envío</span>
        <span>A calcular</span>
      </div>
      <div className="mt-3 flex justify-between border-t border-neutral-200 pt-3 font-semibold text-neutral-900">
        <span>Total</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <Link
        href={checkoutHref}
        className={`mt-4 block rounded-lg px-4 py-2 text-center font-medium text-white ${
          itemCount > 0 ? "bg-brand-600 hover:bg-brand-700" : "pointer-events-none bg-neutral-300"
        }`}
      >
        Ir a pagar
      </Link>
    </div>
  );
}
