import { ProductSummary } from "../lib/product-helpers";
import { ProductCard } from "./product-card";
import { EmptyState } from "./empty-state";
import { BlurFade } from "./magicui/blur-fade";

export function ProductGrid({ products }: { products: ProductSummary[] }) {
  if (products.length === 0) {
    return <EmptyState title="No hay productos" description="Todavía no se cargaron productos para mostrar." />;
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <BlurFade key={`${product.type}-${product.id}`} delay={Math.min(index, 8) * 0.05}>
          <ProductCard product={product} />
        </BlurFade>
      ))}
    </div>
  );
}
