import Link from "next/link";
import { CartBadge } from "./cart-badge";

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold text-neutral-900">
          Tienda Inella
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-neutral-600">
          <Link href="/productos" className="hover:text-brand-700">
            Productos
          </Link>
          <Link href="/login" className="hover:text-brand-700">
            Ingresar
          </Link>
          <CartBadge />
        </nav>
      </div>
    </header>
  );
}
