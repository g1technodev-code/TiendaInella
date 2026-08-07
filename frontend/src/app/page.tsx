"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Truck,
  ShieldCheck,
  CreditCard,
  Headphones,
  CheckCircle2,
  Star,
  Flame,
  Shirt,
  Smartphone,
  Send,
  Zap,
} from "lucide-react";
import { getApparelProducts } from "../lib/api/apparel";
import { getTechProducts } from "../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../lib/product-helpers";
import { ProductGrid } from "../components/product-grid";
import { ProductCardSkeleton } from "../components/ui/skeleton";
import { ErrorBanner } from "../components/error-banner";
import { ApiError } from "../lib/api/client";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

export default function HomePage() {
  const [products, setProducts] = useState<ProductSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "apparel" | "tech">("all");
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  useEffect(() => {
    Promise.all([getApparelProducts(), getTechProducts()])
      .then(([apparel, tech]) => {
        setProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
      })
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : "No pudimos cargar los productos.");
      });
  }, []);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (activeTab === "all") return products;
    return products.filter((p) => p.type === activeTab);
  }, [products, activeTab]);

  const flashDeals = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => p.badge === "Oferta" || p.badge === "Bestseller").slice(0, 4);
  }, [products]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail("");
    }, 4000);
  };

  return (
    <div className="flex flex-col gap-16 pb-12">
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden rounded-2xl bg-[#111111] text-white border border-[#202020] shadow-2xl">
        {/* Subtle Ambient Lighting */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-neutral-700/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid lg:grid-cols-12 gap-8 px-6 sm:px-10 py-12 lg:py-16 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#333333] text-xs font-medium text-neutral-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>E-Commerce Premium · Moda & Tecnología</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white">
              Estilo urbano y tecnología premium <br className="hidden sm:inline" />
              <span className="text-neutral-400">en una sola experiencia.</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-400 max-w-xl font-normal leading-relaxed">
              Selección exclusiva de indumentaria sobria y tecnología probada. Stock real garantizado, atención directa por WhatsApp y despachos rápidos.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <Link href="/productos">
                <Button size="lg" className="w-full sm:w-auto font-semibold bg-white text-black hover:bg-neutral-200">
                  <ShoppingBag className="w-5 h-5 mr-2" /> Explorar Catálogo
                </Button>
              </Link>
              <Link href="/productos?filter=tech">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#333333] bg-[#181818] text-white hover:bg-[#202020]">
                  <Flame className="w-5 h-5 mr-2 text-amber-400" /> Ver Ofertas
                </Button>
              </Link>
            </div>

            {/* Quick Stats Ticker */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#202020] w-full max-w-md">
              <div>
                <span className="text-xl sm:text-2xl font-bold text-white">100%</span>
                <p className="text-[11px] font-medium text-neutral-400">Stock Real</p>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold text-white">24/48h</span>
                <p className="text-[11px] font-medium text-neutral-400">Despacho Exprés</p>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold text-white">Garantía</span>
                <p className="text-[11px] font-medium text-neutral-400">Verificada</p>
              </div>
            </div>
          </div>

          {/* Right Hero Cards Showcase */}
          <div className="lg:col-span-5 hidden lg:flex flex-col gap-4 relative">
            <div className="p-5 rounded-xl bg-[#181818] border border-[#202020] shadow-xl hover:border-[#333333] transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-[#202020] text-white">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Tech & iPhones</h4>
                  <p className="text-xs text-neutral-400">Garantizados con control de calidad</p>
                </div>
              </div>
              <Badge variant="brand">Garantía Inella</Badge>
            </div>

            <div className="p-5 rounded-xl bg-[#181818] border border-[#202020] shadow-xl ml-6 hover:border-[#333333] transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-[#202020] text-white">
                  <Shirt className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Moda & Indumentaria</h4>
                  <p className="text-xs text-neutral-400">Cortes modernos y confección premium</p>
                </div>
              </div>
              <Badge variant="brand">Calidad Textil</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* --- STORE BENEFITS SECTION --- */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Truck, title: "Envío Nacional", desc: "Despachos inmediatos a todo el país" },
          { icon: CreditCard, title: "Pagos Flexibles", desc: "Efectivo, transferencia y tarjetas" },
          { icon: ShieldCheck, title: "Garantía Oficial", desc: "Respaldo directo en tu compra" },
          { icon: Headphones, title: "Soporte WhatsApp", desc: "Consultas y atención personal" },
        ].map((benefit, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center p-5 rounded-xl bg-[#111111] border border-[#202020] shadow-md hover:border-[#333333] transition-colors"
          >
            <div className="p-3 rounded-lg bg-[#181818] text-white mb-3 border border-[#202020]">
              <benefit.icon className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-sm">{benefit.title}</h4>
            <p className="text-xs text-neutral-400 mt-1 leading-snug">{benefit.desc}</p>
          </div>
        ))}
      </section>

      {/* --- CATEGORY CARDS SECTION --- */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Categorías Principales</h2>
            <p className="text-xs text-neutral-400 mt-0.5">Explorá las colecciones oficiales</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/productos?filter=apparel"
            className="group relative overflow-hidden rounded-xl bg-[#111111] border border-[#202020] p-8 text-white shadow-lg hover:border-[#333333] transition-all"
          >
            <div className="relative z-10 flex flex-col justify-between h-full min-h-[160px]">
              <div>
                <Badge variant="brand" className="mb-3">
                  Colección Urbana
                </Badge>
                <h3 className="text-2xl font-bold text-white group-hover:text-neutral-300 transition-colors">
                  Moda & Indumentaria
                </h3>
                <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                  Buzos, remeras y accesorios de estilo minimalista y alta durabilidad.
                </p>
              </div>
              <div className="flex items-center text-xs font-semibold text-neutral-300 mt-6 group-hover:translate-x-1 transition-transform">
                Ver Indumentaria <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
            <Shirt className="absolute -bottom-6 -right-6 w-40 h-40 text-neutral-800/40 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />
          </Link>

          <Link
            href="/productos?filter=tech"
            className="group relative overflow-hidden rounded-xl bg-[#111111] border border-[#202020] p-8 text-white shadow-lg hover:border-[#333333] transition-all"
          >
            <div className="relative z-10 flex flex-col justify-between h-full min-h-[160px]">
              <div>
                <Badge variant="brand" className="mb-3">
                  Tecnología
                </Badge>
                <h3 className="text-2xl font-bold text-white group-hover:text-neutral-300 transition-colors">
                  iPhones & Tech
                </h3>
                <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                  Equipos probados, 100% funcionales y con garantía de satisfacción.
                </p>
              </div>
              <div className="flex items-center text-xs font-semibold text-neutral-300 mt-6 group-hover:translate-x-1 transition-transform">
                Ver Tecnología <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
            <Smartphone className="absolute -bottom-6 -right-6 w-40 h-40 text-neutral-800/40 group-hover:scale-105 transition-transform duration-500 pointer-events-none" />
          </Link>
        </div>
      </section>

      {/* --- FEATURED PRODUCTS CATALOG --- */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-neutral-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Zap className="w-4 h-4 text-amber-400" /> Selección Destacada
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Productos Disponibles
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#111111] border border-[#202020] shrink-0">
            {[
              { id: "all", label: "Todos" },
              { id: "apparel", label: "Moda" },
              { id: "tech", label: "Tecnología" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "all" | "apparel" | "tech")}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#202020] text-white border border-[#333333]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {error && <ErrorBanner message={error} />}

        {!error && !products && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <ProductCardSkeleton key={n} />
            ))}
          </div>
        )}

        {!error && products && <ProductGrid products={filteredProducts.slice(0, 8)} />}

        <div className="mt-10 text-center">
          <Link href="/productos">
            <Button variant="outline" size="lg" className="rounded-xl font-semibold bg-[#111111] border-[#333333] text-white hover:bg-[#181818]">
              Ver catálogo completo <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* --- FLASH DEALS HIGHLIGHT --- */}
      {flashDeals.length > 0 && (
        <section className="rounded-xl bg-[#111111] border border-[#202020] p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Ofertas Especiales</h3>
            </div>
            <Badge variant="sale">OFERTAS</Badge>
          </div>
          <ProductGrid products={flashDeals} />
        </section>
      )}

      {/* --- TESTIMONIALS / REVIEWS SECTION --- */}
      <section className="rounded-xl bg-[#111111] p-8 border border-[#202020]">
        <div className="text-center max-w-lg mx-auto mb-8">
          <h3 className="text-xl font-bold text-white">Opiniones de Clientes</h3>
          <p className="text-xs text-neutral-400 mt-1">
            Experiencias de quienes ya compraron en TiendaInella
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Martín G.",
              city: "Buenos Aires",
              text: "Compré un iPhone 13 en impecable estado. Llegó en menos de 24 horas y con garantía. Excelente atención.",
              rating: 5,
            },
            {
              name: "Sofía R.",
              city: "Córdoba",
              text: "Los buzos hoodies son de una calidad suprema, súper abrigados y el calce perfecto. Vuelvo a comprar seguro.",
              rating: 5,
            },
            {
              name: "Lucas P.",
              city: "Rosario",
              text: "Proceso de compra súper fluido y claro. La atención por WhatsApp resolvió mis dudas al instante.",
              rating: 5,
            },
          ].map((review, index) => (
            <div key={index} className="p-5 rounded-xl bg-[#181818] border border-[#202020] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed italic">&quot;{review.text}&quot;</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#202020] flex items-center justify-between">
                <div>
                  <h5 className="font-semibold text-white text-xs">{review.name}</h5>
                  <span className="text-[10px] text-neutral-400">{review.city}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/30">
                  <CheckCircle2 className="w-3 h-3" /> Verificado
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- NEWSLETTER SECTION --- */}
      <section className="rounded-xl bg-[#111111] text-white p-8 sm:p-12 border border-[#202020] relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-4">
          <div className="p-3 rounded-xl bg-[#181818] border border-[#333333]">
            <Send className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold">Novedades & Descuentos</h3>
          <p className="text-xs sm:text-sm text-neutral-400">
            Recibí avisos de reposición de stock, nuevos ingresos y cupones exclusivos.
          </p>

          {subscribed ? (
            <div className="p-4 rounded-xl bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 font-semibold text-sm">
              ¡Gracias por suscribirte! Te avisaremos de los nuevos ingresos. 🎉
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full max-w-md mt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Tu correo electrónico..."
                className="px-4 py-3 rounded-xl bg-[#181818] border border-[#333333] text-white placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-500 flex-1"
              />
              <Button type="submit" className="font-semibold bg-white text-black hover:bg-neutral-200 shrink-0">
                Suscribirme
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
