"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Tag, Sparkles } from "lucide-react";
import { formatPrice } from "../lib/format";
import { Button } from "./ui/button";

interface CartSummaryProps {
  subtotal: number;
  itemCount: number;
  checkoutHref?: string;
}

export function CartSummary({ subtotal, itemCount, checkoutHref = "/checkout" }: CartSummaryProps) {
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const FREE_SHIPPING_THRESHOLD = 50000;
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");

    if (coupon.trim().toUpperCase() === "INELLA10" || coupon.trim().toUpperCase() === "BIENVENIDO" || coupon.trim().toUpperCase() === "INLA10") {
      const discount = Math.round(subtotal * 0.1);
      setAppliedDiscount(discount);
      setCouponSuccess("¡Cupón del 10% OFF aplicado con éxito!");
    } else {
      setCouponError("Cupón no válido o expirado.");
    }
  };

  const finalTotal = Math.max(0, subtotal - appliedDiscount);

  return (
    <div className="rounded-xl border border-[#202020] bg-[#111111] p-6 shadow-md flex flex-col gap-5 sticky top-24">
      <h2 className="text-lg font-bold text-white border-b border-[#181818] pb-3">
        Resumen de Compra
      </h2>

      {/* Free Shipping Progress Indicator */}
      <div className="p-3.5 rounded-lg bg-[#181818] border border-[#202020] flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-semibold text-white">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            {remainingForFreeShipping === 0
              ? "¡Tenés Envío Gratis disponible!"
              : `Te faltan ${formatPrice(remainingForFreeShipping)} para Envío GRATIS`}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#202020] overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Coupon Form */}
      <form onSubmit={handleApplyCoupon} className="flex gap-2">
        <div className="relative flex-1">
          <Tag className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Cupón (ej: INLA10)"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#181818] text-xs font-semibold text-white border border-[#333333] outline-none focus:border-neutral-500 uppercase"
          />
        </div>
        <Button type="submit" variant="outline" size="sm" className="font-semibold bg-[#181818] border-[#333333] text-white shrink-0">
          Aplicar
        </Button>
      </form>

      {couponSuccess && <p className="text-xs font-semibold text-emerald-400">{couponSuccess}</p>}
      {couponError && <p className="text-xs font-semibold text-rose-400">{couponError}</p>}

      {/* Totals Breakdown */}
      <div className="space-y-2.5 pt-2 text-xs font-medium text-neutral-400">
        <div className="flex justify-between">
          <span>Subtotal ({itemCount} {itemCount === 1 ? "producto" : "productos"})</span>
          <span className="font-bold text-white">{formatPrice(subtotal)}</span>
        </div>

        {appliedDiscount > 0 && (
          <div className="flex justify-between text-emerald-400 font-bold">
            <span>Descuento aplicado</span>
            <span>-{formatPrice(appliedDiscount)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Costo de envío estimado</span>
          <span className="text-neutral-400 font-medium">
            {subtotal >= FREE_SHIPPING_THRESHOLD ? "¡Gratis!" : "A calcular en checkout"}
          </span>
        </div>

        <div className="flex justify-between border-t border-[#181818] pt-3 text-base font-bold text-white">
          <span>Total Final</span>
          <span>{formatPrice(finalTotal)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <Link href={checkoutHref} className={itemCount > 0 ? "block" : "pointer-events-none"}>
        <Button
          size="lg"
          disabled={itemCount === 0}
          className="w-full font-bold text-sm py-3.5 bg-white text-black hover:bg-neutral-200"
        >
          <span>Ir a pagar</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400 font-medium pt-2">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>Compra 100% Protegida y Encriptada</span>
      </div>
    </div>
  );
}
