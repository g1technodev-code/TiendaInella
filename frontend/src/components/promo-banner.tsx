"use client";

import { Sparkles, Truck, ShieldCheck } from "lucide-react";

export function PromoBanner() {
  return (
    <div className="bg-[#050505] text-neutral-300 text-xs py-2 px-4 border-b border-[#181818]">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        <div className="hidden md:flex items-center gap-4 text-neutral-400 font-medium text-[11px]">
          <span className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-neutral-300" /> Envíos asegurados a todo el país
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Garantía de fábrica en tecnología
          </span>
        </div>

        <div className="mx-auto md:mx-0 flex items-center gap-2 font-medium text-xs text-white tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>Colección Exclusiva · Envíos Prioritarios en 24h</span>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-neutral-400 text-[11px]">
          <span className="hover:text-white transition-colors cursor-pointer">Atención Personalizada</span>
          <span>•</span>
          <span className="hover:text-white transition-colors cursor-pointer">Compra Segura</span>
        </div>
      </div>
    </div>
  );
}
