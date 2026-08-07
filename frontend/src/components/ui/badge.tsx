import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "sale" | "new" | "bestseller" | "outline" | "secondary" | "success";
}

export function Badge({ className, variant = "brand", children, ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide transition-colors";
  
  const variants = {
    brand: "bg-brand-100 text-brand-700 border border-brand-200",
    sale: "bg-rose-500 text-white shadow-xs font-bold uppercase text-[10px]",
    new: "bg-emerald-500 text-white font-bold uppercase text-[10px]",
    bestseller: "bg-amber-500 text-white font-bold uppercase text-[10px]",
    outline: "border border-neutral-300 text-neutral-700 bg-white",
    secondary: "bg-neutral-100 text-neutral-800 border border-neutral-200",
    success: "bg-emerald-100 text-emerald-800 border border-emerald-200",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
