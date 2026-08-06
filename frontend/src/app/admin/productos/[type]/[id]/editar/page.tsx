"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getApparelProductById } from "../../../../../../lib/api/apparel";
import { getTechProductById } from "../../../../../../lib/api/tech";
import { ApparelProduct } from "../../../../../../lib/types/apparel";
import { TechProduct } from "../../../../../../lib/types/tech";
import { ApparelProductForm } from "../../../../../../components/admin/apparel-product-form";
import { TechProductForm } from "../../../../../../components/admin/tech-product-form";
import { LoadingSpinner } from "../../../../../../components/loading-spinner";
import { ErrorBanner } from "../../../../../../components/error-banner";
import { ApiError } from "../../../../../../lib/api/client";

type Loaded =
  | { kind: "apparel"; product: ApparelProduct }
  | { kind: "tech"; product: TechProduct };

export default function EditProductPage() {
  const params = useParams<{ type: string; id: string }>();
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.type === "apparel") {
      getApparelProductById(params.id)
        .then((product) => setLoaded({ kind: "apparel", product }))
        .catch((err) => setError(err instanceof ApiError ? err.message : "No pudimos cargar el producto."));
    } else if (params.type === "tech") {
      getTechProductById(params.id)
        .then((product) => setLoaded({ kind: "tech", product }))
        .catch((err) => setError(err instanceof ApiError ? err.message : "No pudimos cargar el producto."));
    } else {
      setError("Categoría de producto inválida.");
    }
  }, [params.type, params.id]);

  if (error) return <ErrorBanner message={error} />;
  if (!loaded) return <LoadingSpinner label="Cargando producto..." />;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-neutral-900">Editar producto</h1>
      {loaded.kind === "apparel" ? (
        <ApparelProductForm productId={loaded.product.id} initialProduct={loaded.product} />
      ) : (
        <TechProductForm productId={loaded.product.id} initialProduct={loaded.product} />
      )}
    </div>
  );
}
