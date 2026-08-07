"use client";

import { Sparkles, Truck, ShieldCheck } from "lucide-react";

export function PromoBanner() {
  return (
    <div className="bg-neutral-950 text-white text-xs py-2 px-4 border-b border-neutral-800">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        <div className="hidden md:flex items-center gap-4 text-neutral-400 font-medium">
          <span className="flex items-center gap-1">
            <Truck className="w-3.5 h-3.5 text-brand-400" /> Envíos a todo el país en 24/48hs
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 12 cuotas sin interés
          </span>
        </div>

        <div className="mx-auto md:mx-0 flex items-center gap-2 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>¡Envío GRATIS en compras superiores a $50.000!</span>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-neutral-400">
          <span className="hover:text-white transition-colors cursor-pointer">Soporte 24/7</span>
          <span>•</span>
          <span className="hover:text-white transition-colors cursor-pointer">Seguimiento de Envío</span>
        </div>
      </div>
    </div>
  );
}
