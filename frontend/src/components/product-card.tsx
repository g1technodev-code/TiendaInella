import Link from "next/link";
import { ProductSummary } from "../lib/product-helpers";
import { formatPrice } from "../lib/format";
import { ProductThumbnail } from "./product-thumbnail";
import { MagicCard } from "./magicui/magic-card";

export function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <MagicCard className="border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/productos/${product.type}/${product.id}`} className="group flex flex-col p-3">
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
    </MagicCard>
  );
}
