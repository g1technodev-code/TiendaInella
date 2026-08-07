"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Layers, ShieldCheck, Zap, Menu, X, ArrowRight, ShoppingBag, User } from "lucide-react";
import { AuthStatus } from "./auth-status";
import { CartBadge } from "./cart-badge";
import { PromoBanner } from "./promo-banner";
import { SearchModal } from "./search-modal";

export function SiteHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <PromoBanner />
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#202020] transition-all duration-200 shadow-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6 py-3 gap-2 sm:gap-4">
          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#111111] border border-[#202020] text-neutral-300 hover:text-white transition-colors"
            aria-label="Abrir menú de navegación"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo INLA */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-lg bg-[#0A0A0A] border border-[#333333] flex items-center justify-center overflow-hidden shadow-inner group-hover:border-neutral-400 transition-all shrink-0">
              <Image
                src="/logo-inla.jpeg"
                alt="INLA Logo"
                width={120}
                height={35}
                className="h-6 sm:h-7 w-auto object-contain brightness-110"
                priority
              />
            </div>
            <span className="hidden xs:inline-block text-[11px] font-bold text-neutral-400 uppercase tracking-widest leading-none">
              Apparel & Tech
            </span>
          </Link>

          {/* Quick Search Bar (Desktop Trigger) */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="hidden md:flex items-center gap-3 w-full max-w-md px-4 py-2 rounded-lg bg-[#111111] hover:bg-[#181818] text-neutral-400 border border-[#202020] hover:border-[#333333] text-sm font-medium transition-all text-left"
          >
            <Search className="w-4 h-4 text-neutral-400" />
            <span className="text-neutral-400 flex-1 text-xs">Buscar ropa, tecnología, iPhones...</span>
            <kbd className="hidden lg:inline-block px-2 py-0.5 text-[10px] font-mono font-bold text-neutral-300 bg-[#202020] rounded border border-[#333333]">
              ⌘K
            </kbd>
          </button>

          {/* User & Cart Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Mobile Search Icon */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden p-2 text-neutral-300 hover:text-white rounded-lg bg-[#111111] border border-[#202020] transition-colors"
              aria-label="Buscar"
            >
              <Search className="w-4 h-4" />
            </button>

            <AuthStatus />
            <CartBadge />
          </div>
        </div>

        {/* Categories Desktop Bar */}
        <div className="hidden md:block border-t border-[#181818] bg-[#111111]/80 px-4 py-2">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-6 text-xs font-semibold text-neutral-300">
            <div className="flex items-center gap-6 whitespace-nowrap">
              <Link
                href="/productos"
                className="flex items-center gap-1.5 text-white hover:text-neutral-300 font-bold transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-neutral-400" /> Catálogo Completo
              </Link>
              <Link href="/productos" className="hover:text-white transition-colors">
                Moda & Indumentaria
              </Link>
              <Link href="/productos" className="hover:text-white transition-colors">
                iPhones & Tecnología
              </Link>
              <Link href="/productos" className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Ofertas Destacadas
              </Link>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-neutral-400 font-medium whitespace-nowrap">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-neutral-400" /> Garantía Oficial
              </span>
              <span>•</span>
              <span>Envío Nacional</span>
            </div>
          </div>
        </div>

        {/* Mobile Fullscreen Slide Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-[#202020] bg-[#0A0A0A] px-4 py-6 shadow-2xl animate-in slide-in-from-top duration-200 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Navegación</span>
              <Link
                href="/productos"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg bg-[#111111] border border-[#202020] text-sm font-semibold text-white hover:bg-[#181818]"
              >
                <span className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-neutral-400" /> Catálogo Completo
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </Link>

              <Link
                href="/productos"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg bg-[#111111] border border-[#202020] text-sm font-semibold text-white hover:bg-[#181818]"
              >
                <span>Moda & Indumentaria</span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </Link>

              <Link
                href="/productos"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg bg-[#111111] border border-[#202020] text-sm font-semibold text-white hover:bg-[#181818]"
              >
                <span>iPhones & Tecnología</span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </Link>
            </div>

            <div className="flex flex-col gap-2 border-t border-[#181818] pt-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Administración</span>
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg bg-[#181818] border border-[#333333] text-sm font-semibold text-white hover:bg-[#202020]"
              >
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-neutral-300" /> Panel de Control Admin
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </Link>
            </div>

            <div className="pt-2 text-center text-[11px] text-neutral-400 font-medium">
              <span>Garantía Oficial INLA • Despachos a todo el país</span>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
