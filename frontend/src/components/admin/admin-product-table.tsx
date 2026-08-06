import Link from "next/link";
import { ProductSummary } from "../../lib/product-helpers";
import { formatPrice } from "../../lib/format";
import { ProductThumbnail } from "../product-thumbnail";

interface AdminProductTableProps {
  products: ProductSummary[];
  onDelete: (product: ProductSummary) => void;
  deletingId: string | null;
}

export function AdminProductTable({ products, onDelete, deletingId }: AdminProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-neutral-300 py-12 text-center text-sm text-neutral-500">
        No hay productos cargados todavía.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600">
          <tr>
            <th className="px-4 py-3 font-medium">Producto</th>
            <th className="px-4 py-3 font-medium">Categoría</th>
            <th className="px-4 py-3 font-medium">Precio desde</th>
            <th className="px-4 py-3 font-medium">Stock</th>
            <th className="px-4 py-3 font-medium text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={`${product.type}-${product.id}`} className="border-b border-neutral-100 last:border-b-0">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10">
                    <ProductThumbnail name={product.name} color={product.swatchColor} type={product.type} />
                  </div>
                  <span className="font-medium text-neutral-900">{product.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-neutral-600">{product.subtitle}</td>
              <td className="px-4 py-3 text-neutral-600">{formatPrice(product.priceFrom)}</td>
              <td className="px-4 py-3 text-neutral-600">
                {product.inStock ? "En stock" : "Sin stock"}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-3">
                  <Link
                    href={`/admin/productos/${product.type}/${product.id}/editar`}
                    className="font-medium text-brand-700 hover:underline"
                  >
                    Editar
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    disabled={deletingId === product.id}
                    className="font-medium text-red-600 hover:underline disabled:opacity-50"
                  >
                    {deletingId === product.id ? "Eliminando..." : "Eliminar"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
