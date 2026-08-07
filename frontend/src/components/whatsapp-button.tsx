"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export function WhatsAppButton({
  phoneNumber = "542645703023",
  defaultMessage = "¡Hola INLA! Quisiera consultar sobre los productos del catálogo.",
}: WhatsAppButtonProps) {
  const encodedMsg = encodeURIComponent(defaultMessage);
  const href = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodedMsg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-[#181818] hover:bg-[#202020] text-white border border-[#333333] shadow-2xl rounded-full transition-all duration-300 group hover:scale-105"
    >
      <div className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/20 animate-ping"></span>
        <MessageCircle className="w-5 h-5 text-emerald-400 fill-emerald-500/10 group-hover:text-emerald-300 transition-colors" />
      </div>
      <span className="text-xs font-medium tracking-wide text-neutral-200 group-hover:text-white hidden sm:inline">
        ¿Consultas? Chat WhatsApp
      </span>
    </a>
  );
}
