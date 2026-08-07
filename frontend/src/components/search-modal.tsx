"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X, ChevronRight, Sparkles } from "lucide-react";
import { getApparelProducts } from "../lib/api/apparel";
import { getTechProducts } from "../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../lib/product-helpers";
import { formatPrice } from "../lib/format";
import { ProductThumbnail } from "./product-thumbnail";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [allProducts, setAllProducts] = useState<ProductSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      if (allProducts.length === 0) {
        setLoading(true);
        Promise.all([getApparelProducts(), getTechProducts()])
          .then(([apparel, tech]) => {
            setAllProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
          })
          .catch(() => {})
          .finally(() => setLoading(false));
      }
    } else {
      setQuery("");
    }
  }, [isOpen, allProducts.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-neutral-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-neutral-100 flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-neutral-100 bg-neutral-50/50">
          <Search className="w-5 h-5 text-neutral-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar iPhones, buzos, zapatillas..."
            className="w-full text-base font-medium text-neutral-900 placeholder:text-neutral-400 bg-transparent outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-neutral-400 hover:text-neutral-600 rounded-full hover:bg-neutral-200/50 mr-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs font-semibold text-neutral-500 hover:text-neutral-900 border border-neutral-200 rounded-lg hover:bg-white"
          >
            ESC
          </button>
        </div>

        {/* Results Area */}
        <div className="overflow-y-auto p-4 flex-1">
          {loading && (
            <div className="py-8 text-center text-neutral-500 text-sm flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
              Cargando catálogo...
            </div>
          )}

          {!loading && !query && (
            <div>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                Búsquedas populares
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["iPhone 15 Pro", "Remeras", "iPhone 13", "Buzos Hoodie", "Accesorios"].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 border border-transparent transition-all"
                  >
                    <Sparkles className="w-3 h-3 inline mr-1 text-brand-500" />
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && query && filtered.length === 0 && (
            <div className="py-12 text-center text-neutral-500">
              <p className="text-base font-semibold text-neutral-800">No encontramos resultados</p>
              <p className="text-xs mt-1 text-neutral-500">Probá con términos como &quot;iPhone&quot; o &quot;Remera&quot;</p>
            </div>
          )}

          {!loading && query && filtered.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                {filtered.length} productos encontrados
              </p>
              {filtered.map((product) => (
                <Link
                  key={product.id}
                  href={`/productos/${product.type}/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 p-2.5 rounded-xl hover:bg-neutral-50 transition-colors group border border-transparent hover:border-neutral-100"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-neutral-100">
                    <ProductThumbnail
                      name={product.name}
                      color={product.swatchColor}
                      type={product.type}
                      imageUrl={product.imageUrl}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                      {product.subtitle}
                    </span>
                    <h4 className="text-sm font-semibold text-neutral-900 group-hover:text-brand-600 truncate">
                      {product.name}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-neutral-900">
                      {formatPrice(product.priceFrom)}
                    </span>
                    <div className="flex items-center justify-end text-xs text-brand-600 font-medium mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      Ver producto <ChevronRight className="w-3 h-3 ml-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
