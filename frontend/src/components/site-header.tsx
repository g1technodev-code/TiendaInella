"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, Store, Layers } from "lucide-react";
import { AuthStatus } from "./auth-status";
import { CartBadge } from "./cart-badge";
import { PromoBanner } from "./promo-banner";
import { SearchModal } from "./search-modal";

export function SiteHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [wishlistCount] = useState(0); // Optional wishlist badge placeholder

  return (
    <>
      <PromoBanner />
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-200/80 transition-all duration-200 shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5 gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-fuchsia-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <Store className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-neutral-900 leading-tight">
                Tienda<span className="text-brand-600">Inella</span>
              </span>
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest leading-none">
                Apparel & Tech
              </span>
            </div>
          </Link>

          {/* Quick Search Bar (Large Trigger) */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="hidden md:flex items-center gap-3 w-full max-w-md px-4 py-2 rounded-xl bg-neutral-100/80 hover:bg-neutral-100 text-neutral-400 border border-neutral-200/60 hover:border-neutral-300 text-sm font-medium transition-all text-left shadow-inner"
          >
            <Search className="w-4 h-4 text-neutral-400" />
            <span className="text-neutral-400 flex-1">Buscar productos, marcas, iPhones...</span>
            <kbd className="hidden lg:inline-block px-2 py-0.5 text-[10px] font-bold text-neutral-400 bg-white rounded border border-neutral-200 shadow-2xs">
              ⌘K
            </kbd>
          </button>

          {/* User & Cart Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden p-2.5 text-neutral-700 hover:text-brand-600 rounded-xl hover:bg-neutral-100 transition-colors"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button (Interactive toggle indication) */}
            <Link
              href="/productos?filter=wishlist"
              className="hidden sm:flex p-2.5 text-neutral-700 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors relative"
              title="Favoritos"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </Link>

            <AuthStatus />
            <CartBadge />
          </div>
        </div>

        {/* Categories Secondary Navigation Menu */}
        <div className="border-t border-neutral-100 bg-neutral-50/60 px-4 py-2">
          <div className="mx-auto max-w-7xl flex items-center justify-between overflow-x-auto no-scrollbar gap-6 text-xs font-semibold text-neutral-600">
            <div className="flex items-center gap-6 whitespace-nowrap">
              <Link
                href="/productos"
                className="flex items-center gap-1.5 text-neutral-900 hover:text-brand-600 font-bold transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-brand-600" /> Catálogo Completo
              </Link>
              <Link href="/productos" className="hover:text-brand-600 transition-colors">
                Moda & Indumentaria
              </Link>
              <Link href="/productos" className="hover:text-brand-600 transition-colors">
                iPhones & Tecnología
              </Link>
              <Link href="/productos" className="text-rose-600 font-bold hover:text-rose-700 transition-colors flex items-center gap-1">
                🔥 Ofertas del mes
              </Link>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-[11px] text-neutral-400 font-medium whitespace-nowrap">
              <span>Garantía Oficial</span>
              <span>•</span>
              <span>Cambios Gratis</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
