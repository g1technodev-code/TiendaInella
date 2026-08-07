"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ApparelProductForm } from "../../../../components/admin/apparel-product-form";
import { TechProductForm } from "../../../../components/admin/tech-product-form";

function NewProductContent() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") === "tech" ? "tech" : "apparel";

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="border-b border-[#202020] pb-4">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Nuevo Producto — {type === "apparel" ? "Moda / Ropa" : "iPhones / Tech"}
        </h1>
        <p className="text-xs text-neutral-400 mt-1">Completa los campos requeridos para publicar el producto en la tienda</p>
      </div>

      {type === "apparel" ? <ApparelProductForm /> : <TechProductForm />}
    </div>
  );
}

export default function NewProductPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-xs">Cargando formulario...</div>}>
      <NewProductContent />
    </Suspense>
  );
}
