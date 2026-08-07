import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "sale" | "new" | "bestseller" | "outline" | "secondary" | "success" | "lowStock" | "outOfStock";
}

export function Badge({ className, variant = "brand", children, ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium tracking-wide transition-colors";
  
  const variants = {
    brand: "bg-[#181818] text-white border border-[#333333]",
    sale: "bg-[#181818] text-amber-300 border border-amber-500/30 font-bold uppercase text-[10px]",
    new: "bg-[#181818] text-emerald-400 border border-emerald-500/30 font-bold uppercase text-[10px]",
    bestseller: "bg-[#181818] text-white border border-neutral-600 font-bold uppercase text-[10px]",
    outline: "border border-[#333333] text-neutral-300 bg-transparent",
    secondary: "bg-[#202020] text-neutral-300 border border-[#333333]",
    success: "bg-emerald-950/60 text-emerald-400 border border-emerald-800/40",
    lowStock: "bg-amber-950/60 text-amber-400 border border-amber-800/40 font-semibold",
    outOfStock: "bg-rose-950/60 text-rose-400 border border-rose-800/40 font-semibold",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
