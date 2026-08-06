"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getApparelProductById } from "../../../../lib/api/apparel";
import { getTechProductById } from "../../../../lib/api/tech";
import { ApparelProduct } from "../../../../lib/types/apparel";
import { TechProduct } from "../../../../lib/types/tech";
import { apparelVariantLabel, techVariantLabel } from "../../../../lib/product-helpers";
import { formatPrice } from "../../../../lib/format";
import { ProductThumbnail } from "../../../../components/product-thumbnail";
import { VariantSelector, VariantOption } from "../../../../components/variant-selector";
import { LoadingSpinner } from "../../../../components/loading-spinner";
import { ErrorBanner } from "../../../../components/error-banner";
import { ApiError } from "../../../../lib/api/client";
import { useCartStore } from "../../../../store/cart-store";

type LoadedProduct =
  | { kind: "apparel"; product: ApparelProduct }
  | { kind: "tech"; product: TechProduct };

export default function ProductDetailPage() {
  const params = useParams<{ type: string; id: string }>();
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const [loaded, setLoaded] = useState<LoadedProduct | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  useEffect(() => {
    setLoaded(null);
    setError(null);
    setSelectedVariantId(null);

    if (params.type === "apparel") {
      getApparelProductById(params.id)
        .then((product) => setLoaded({ kind: "apparel", product }))
        .catch((err: unknown) => setError(err instanceof ApiError ? err.message : "No pudimos cargar el producto."));
    } else if (params.type === "tech") {
      getTechProductById(params.id)
        .then((product) => setLoaded({ kind: "tech", product }))
        .catch((err: unknown) => setError(err instanceof ApiError ? err.message : "No pudimos cargar el producto."));
    } else {
      setError("Categoría de producto inválida.");
    }
  }, [params.type, params.id]);

  const variantOptions: VariantOption[] = useMemo(() => {
    if (!loaded) return [];
    if (loaded.kind === "apparel") {
      return loaded.product.variants.map((variant) => ({
        id: variant.id,
        label: apparelVariantLabel(variant),
        disabled: variant.stock <= 0,
      }));
    }
    return loaded.product.variants.map((variant) => ({
      id: variant.id,
      label: techVariantLabel(variant),
      disabled: variant.stock <= 0,
    }));
  }, [loaded]);

  const selectedVariant = useMemo(() => {
    if (!loaded) return null;
    return loaded.product.variants.find((variant) => variant.id === selectedVariantId) ?? null;
  }, [loaded, selectedVariantId]);

  if (error) return <ErrorBanner message={error} />;
  if (!loaded) return <LoadingSpinner label="Cargando producto..." />;

  const { product } = loaded;

  async function handleAddToCart() {
    if (!loaded || !selectedVariant) return;

    setAdding(true);
    setAddError(null);

    try {
      await addItem({
        type: loaded.kind,
        productId: product.id,
        variantId: selectedVariant.id,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      setAddError(err instanceof Error ? err.message : "No pudimos agregar el producto al carrito.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="sm:sticky sm:top-8 sm:self-start">
        <ProductThumbnail
          name={product.name}
          color={loaded.kind === "apparel" ? loaded.product.variants[0]?.attributes.hexColor ?? "#8b5cf6" : "#111827"}
          type={loaded.kind}
          imageUrl={product.images[0]}
        />
      </div>

      <div>
        <span className="text-xs font-medium uppercase tracking-wide text-brand-600">
          {loaded.kind === "apparel" ? "Ropa" : loaded.product.model}
        </span>
        <h1 className="mt-1 text-2xl font-bold text-neutral-900">{product.name}</h1>
        <p className="mt-2 text-neutral-600">{product.description}</p>

        <div className="mt-4 text-2xl font-semibold text-neutral-900">
          {selectedVariant ? formatPrice(selectedVariant.price) : formatPrice(product.price)}
        </div>

        <div className="mt-6">
          <h2 className="mb-2 text-sm font-medium text-neutral-700">Elegí una opción</h2>
          <VariantSelector
            options={variantOptions}
            selectedId={selectedVariantId}
            onSelect={setSelectedVariantId}
          />
        </div>

        {selectedVariant && (
          <p className="mt-3 text-sm text-neutral-500">
            {selectedVariant.stock > 0 ? `${selectedVariant.stock} unidades disponibles` : "Sin stock"}
          </p>
        )}

        {addError && (
          <div className="mt-4">
            <ErrorBanner message={addError} />
          </div>
        )}

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!selectedVariant || selectedVariant.stock <= 0 || adding}
          className="mt-6 w-full rounded-lg bg-brand-600 px-4 py-3 font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
        >
          {adding ? "Agregando..." : added ? "Agregado ✓" : "Agregar al carrito"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/carrito")}
          className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-brand-400"
        >
          Ver carrito
        </button>
      </div>
    </div>
  );
}
