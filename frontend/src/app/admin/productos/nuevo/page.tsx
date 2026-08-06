"use client";

import { useSearchParams } from "next/navigation";
import { ApparelProductForm } from "../../../../components/admin/apparel-product-form";
import { TechProductForm } from "../../../../components/admin/tech-product-form";

export default function NewProductPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") === "tech" ? "tech" : "apparel";

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-neutral-900">
        Nuevo producto — {type === "apparel" ? "Ropa" : "Tech"}
      </h1>
      {type === "apparel" ? <ApparelProductForm /> : <TechProductForm />}
    </div>
  );
}
