import Link from "next/link";
import { ProductSummary } from "../lib/product-helpers";
import { formatPrice } from "../lib/format";
import { ProductThumbnail } from "./product-thumbnail";

export function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <Link
      href={`/productos/${product.type}/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white p-3 transition hover:shadow-md"
    >
      <ProductThumbnail
        name={product.name}
        color={product.swatchColor}
        type={product.type}
        imageUrl={product.imageUrl}
      />
      <div className="mt-3 flex flex-1 flex-col">
        <span className="text-xs font-medium uppercase tracking-wide text-brand-600">
          {product.subtitle}
        </span>
        <h3 className="mt-1 line-clamp-2 font-medium text-neutral-900 group-hover:text-brand-700">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-semibold text-neutral-900">Desde {formatPrice(product.priceFrom)}</span>
          {!product.inStock && (
            <span className="text-xs font-medium text-red-600">Sin stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
