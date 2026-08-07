import Link from "next/link";
import { ProductSummary } from "../../lib/product-helpers";
import { formatPrice } from "../../lib/format";
import { ProductThumbnail } from "../product-thumbnail";
import { Badge } from "../ui/badge";

interface AdminProductTableProps {
  products: ProductSummary[];
  onDelete: (product: ProductSummary) => void;
  deletingId: string | null;
}

export function AdminProductTable({ products, onDelete, deletingId }: AdminProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#333333] bg-[#111111] py-12 text-center text-xs text-neutral-400">
        No hay productos cargados en esta categoría.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#202020] bg-[#111111]">
      <table className="w-full min-w-[640px] text-left text-xs">
        <thead className="border-b border-[#202020] bg-[#181818] text-neutral-300">
          <tr>
            <th className="px-4 py-3.5 font-bold uppercase tracking-wider text-[10px]">Producto</th>
            <th className="px-4 py-3.5 font-bold uppercase tracking-wider text-[10px]">Categoría</th>
            <th className="px-4 py-3.5 font-bold uppercase tracking-wider text-[10px]">Precio desde</th>
            <th className="px-4 py-3.5 font-bold uppercase tracking-wider text-[10px]">Disponibilidad</th>
            <th className="px-4 py-3.5 font-bold uppercase tracking-wider text-[10px] text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#181818]">
          {products.map((product) => (
            <tr key={`${product.type}-${product.id}`} className="hover:bg-[#181818]/60 transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#181818] border border-[#202020] shrink-0 p-0.5">
                    <ProductThumbnail name={product.name} color={product.swatchColor} type={product.type} />
                  </div>
                  <span className="font-semibold text-white">{product.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-neutral-400 capitalize">{product.subtitle}</td>
              <td className="px-4 py-3 font-mono font-medium text-white">{formatPrice(product.priceFrom)}</td>
              <td className="px-4 py-3">
                {product.inStock ? (
                  <Badge variant="success">En stock</Badge>
                ) : (
                  <Badge variant="outOfStock">Sin stock</Badge>
                )}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-3">
                  <Link
                    href={`/admin/productos/${product.type}/${product.id}/editar`}
                    className="font-semibold text-neutral-300 hover:text-white underline"
                  >
                    Editar
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    disabled={deletingId === product.id}
                    className="font-semibold text-rose-400 hover:text-rose-300 underline disabled:opacity-50"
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
