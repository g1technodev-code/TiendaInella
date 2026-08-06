import Link from "next/link";
import { AuthStatus } from "./auth-status";
import { CartBadge } from "./cart-badge";
import { AnimatedGradientText } from "./magicui/animated-gradient-text";

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          <AnimatedGradientText className="from-brand-600 via-fuchsia-500 to-brand-600">
            Tienda Inella
          </AnimatedGradientText>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-neutral-600">
          <Link href="/productos" className="hover:text-brand-700">
            Productos
          </Link>
          <AuthStatus />
          <CartBadge />
        </nav>
      </div>
    </header>
  );
}
