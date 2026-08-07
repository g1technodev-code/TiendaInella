import { ProductSummary } from "../lib/product-helpers";
import { ProductCard } from "./product-card";
import { EmptyState } from "./empty-state";

export function ProductGrid({ products }: { products: ProductSummary[] }) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No encontramos productos"
        description="No hay ítems coincidentes con el criterio seleccionado."
      />
    );
  }

  return (
    <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
      {products.map((product) => (
        <ProductCard key={`${product.type}-${product.id}`} product={product} />
      ))}
    </div>
  );
}
