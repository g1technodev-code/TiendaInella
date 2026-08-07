"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ShoppingBag,
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
  Heart,
  Share2,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { getApparelProductById, getApparelProducts } from "../../../../lib/api/apparel";
import { getTechProductById, getTechProducts } from "../../../../lib/api/tech";
import { ApparelProduct } from "../../../../lib/types/apparel";
import { TechProduct } from "../../../../lib/types/tech";
import {
  apparelVariantLabel,
  techVariantLabel,
  apparelToSummary,
  techToSummary,
  ProductSummary,
} from "../../../../lib/product-helpers";
import { formatPrice } from "../../../../lib/format";
import { ProductThumbnail } from "../../../../components/product-thumbnail";
import { VariantSelector, VariantOption } from "../../../../components/variant-selector";
import { LoadingSpinner } from "../../../../components/loading-spinner";
import { ErrorBanner } from "../../../../components/error-banner";
import { ApiError } from "../../../../lib/api/client";
import { useCartStore } from "../../../../store/cart-store";
import { ProductGrid } from "../../../../components/product-grid";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";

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
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"specs" | "shipping" | "warranty">("specs");
  const [relatedProducts, setRelatedProducts] = useState<ProductSummary[]>([]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setLoaded(null);
    setError(null);
    setSelectedVariantId(null);
    setQuantity(1);

    if (params.type === "apparel") {
      getApparelProductById(params.id)
        .then((product) => {
          setLoaded({ kind: "apparel", product });
          if (product.variants.length > 0) {
            setSelectedVariantId(product.variants[0].id);
          }
        })
        .catch((err: unknown) => setError(err instanceof ApiError ? err.message : "No pudimos cargar el producto."));

      getApparelProducts()
        .then((list) => setRelatedProducts(list.filter((p) => p.id !== params.id).slice(0, 4).map(apparelToSummary)))
        .catch(() => {});
    } else if (params.type === "tech") {
      getTechProductById(params.id)
        .then((product) => {
          setLoaded({ kind: "tech", product });
          if (product.variants.length > 0) {
            setSelectedVariantId(product.variants[0].id);
          }
        })
        .catch((err: unknown) => setError(err instanceof ApiError ? err.message : "No pudimos cargar el producto."));

      getTechProducts()
        .then((list) => setRelatedProducts(list.filter((p) => p.id !== params.id).slice(0, 4).map(techToSummary)))
        .catch(() => {});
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

  async function handleAddToCart(buyNow = false) {
    if (!loaded || !selectedVariant) return;

    setAdding(true);
    setAddError(null);

    try {
      await addItem(
        {
          type: loaded.kind,
          productId: product.id,
          variantId: selectedVariant.id,
        },
        quantity
      );
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);

      if (buyNow) {
        router.push("/checkout");
      }
    } catch (err) {
      setAddError(err instanceof Error ? err.message : "No pudimos agregar el producto al carrito.");
    } finally {
      setAdding(false);
    }
  }

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const originalPrice = Math.round(currentPrice * 1.15);

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-neutral-400">
        <Link href="/" className="hover:text-white">
          Inicio
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/productos" className="hover:text-white">
          Catálogo
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout Grid */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Image Showcase (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#111111] border border-[#202020] shadow-2xl p-6 flex items-center justify-center">
            <ProductThumbnail
              name={product.name}
              color={loaded.kind === "apparel" ? loaded.product.variants[0]?.attributes.hexColor ?? "#8b5cf6" : "#111827"}
              type={loaded.kind}
              imageUrl={product.images[0]}
            />

            {/* Quick Actions Float */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-3 rounded-full backdrop-blur-md transition-all border border-[#333333] ${
                  isWishlisted ? "bg-[#202020] text-rose-400" : "bg-[#111111]/80 text-neutral-400 hover:bg-[#202020] hover:text-white"
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
              </button>
              <button
                onClick={() => navigator.clipboard?.writeText(window.location.href)}
                className="p-3 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#333333] text-neutral-400 hover:bg-[#202020] hover:text-white transition-all"
                title="Copiar enlace"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Purchasing Panel (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="brand">
                {loaded.kind === "apparel" ? "Moda & Apparel" : loaded.product.model}
              </Badge>
              <Badge variant="success">En Stock</Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">4.9 / 5.0</span>
              <span className="text-xs text-neutral-400">(38 opiniones verificadas)</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-xl bg-[#111111] border border-[#202020] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                Precio Especial
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">
                  {formatPrice(currentPrice)}
                </span>
                <span className="text-sm text-neutral-400 line-through font-medium">
                  {formatPrice(originalPrice)}
                </span>
              </div>
            </div>
            <Badge variant="sale">15% OFF</Badge>
          </div>

          {/* Description */}
          <p className="text-sm text-neutral-300 leading-relaxed">{product.description}</p>

          {/* Variant Selector */}
          <div className="pt-2 border-t border-[#181818]">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
              Seleccionar Opción / Variante
            </label>
            <VariantSelector
              options={variantOptions}
              selectedId={selectedVariantId}
              onSelect={setSelectedVariantId}
            />
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">Cantidad</span>
            <div className="flex items-center rounded-lg border border-[#333333] bg-[#181818] p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1.5 hover:bg-[#202020] rounded text-neutral-300 transition-colors"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-1.5 hover:bg-[#202020] rounded text-neutral-300 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add Error Alert */}
          {addError && <ErrorBanner message={addError} />}

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <Button
              size="lg"
              onClick={() => handleAddToCart(false)}
              disabled={!selectedVariant || selectedVariant.stock <= 0 || adding}
              className="w-full font-bold text-base py-4 bg-white text-black hover:bg-neutral-200"
            >
              {adding ? (
                "Agregando..."
              ) : added ? (
                <span className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" /> ¡Agregado al carrito!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <ShoppingBag className="w-5 h-5" /> Agregar al Carrito
                </span>
              )}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => handleAddToCart(true)}
              disabled={!selectedVariant || selectedVariant.stock <= 0 || adding}
              className="w-full font-semibold text-sm border-[#333333] bg-[#181818] text-white hover:bg-[#202020]"
            >
              Comprar Ahora
            </Button>
          </div>

          {/* Guarantee & Shipping Percks */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#181818] text-center">
            <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#111111] border border-[#202020] text-[11px] font-medium text-neutral-300">
              <Truck className="w-4 h-4 text-white" />
              <span>Envío Nacional</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#111111] border border-[#202020] text-[11px] font-medium text-neutral-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Garantía Oficial</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#111111] border border-[#202020] text-[11px] font-medium text-neutral-300">
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>Cambio Fácil</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Tabs Info */}
      <section className="rounded-xl bg-[#111111] border border-[#202020] p-6 sm:p-8 shadow-md">
        <div className="flex items-center gap-4 border-b border-[#181818] pb-4 overflow-x-auto no-scrollbar">
          {[
            { id: "specs", label: "Especificaciones Técnicas" },
            { id: "shipping", label: "Envíos y Entregas" },
            { id: "warranty", label: "Garantía y Devolución" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "specs" | "shipping" | "warranty")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap border ${
                activeTab === tab.id
                  ? "bg-[#181818] text-white border-[#333333]"
                  : "text-neutral-400 hover:text-white border-transparent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pt-6 text-sm text-neutral-300 leading-relaxed">
          {activeTab === "specs" && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#181818] border border-[#202020]">
                <h5 className="font-bold text-white mb-1">Detalles del Producto</h5>
                <p className="text-xs text-neutral-400">Materiales y confección probados bajo rigurosos estándares de calidad INLA.</p>
              </div>
              <div className="p-4 rounded-lg bg-[#181818] border border-[#202020]">
                <h5 className="font-bold text-white mb-1">Empaque Original</h5>
                <p className="text-xs text-neutral-400">Incluye empaque oficial, sello de seguridad y certificado de autenticidad.</p>
              </div>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="space-y-3">
              <p className="font-semibold text-white">🚀 Métodos de Envío Disponibles:</p>
              <ul className="list-disc list-inside space-y-1 text-xs text-neutral-400">
                <li><strong>Envío Estándar:</strong> 2 a 4 días hábiles a todo el país.</li>
                <li><strong>Envío Express:</strong> Entrega prioritaria en 24 horas.</li>
                <li><strong>Retiro en sucursal:</strong> Sin costo adicional en puntos adheridos.</li>
              </ul>
            </div>
          )}

          {activeTab === "warranty" && (
            <div className="space-y-3 text-xs text-neutral-400">
              <p className="font-semibold text-white text-sm">🛡️ Cobertura de Garantía:</p>
              <p>Todos nuestros productos cuentan con garantía escrita de 6 a 12 meses frente a cualquier defecto de fabricación.</p>
              <p>Tenés hasta 10 días desde recibido el pedido para realizar cambios sin cargo extra.</p>
            </div>
          )}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="rounded-xl bg-[#111111] p-6 sm:p-8 border border-[#202020]">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="w-5 h-5 text-white" />
          <h3 className="text-lg font-bold text-white">Preguntas Frecuentes</h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { q: "¿Tienen garantía los iPhones?", a: "Sí, todos los iPhones cuentan con garantía oficial de 6 meses por fallas de fábrica." },
            { q: "¿Cuáles son las formas de pago?", a: "Aceptamos tarjetas de crédito, débito, MercadoPago y transferencia con descuento." },
            { q: "¿Realizan envíos a todo el país?", a: "Sí, enviamos a todas las provincias argentinas a través de correo prioritario asegurado." },
            { q: "¿Cómo elijo la variante correcta?", a: "En la sección de selección de variante podés ver en tiempo real el stock de cada talle o capacidad." },
          ].map((faq, i) => (
            <div key={i} className="p-4 rounded-lg bg-[#181818] border border-[#202020]">
              <h5 className="font-bold text-xs text-white mb-1">{faq.q}</h5>
              <p className="text-xs text-neutral-400 leading-snug">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Productos Relacionados</h3>
            <Link href="/productos" className="text-xs font-semibold text-neutral-300 hover:text-white">
              Ver más →
            </Link>
          </div>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
