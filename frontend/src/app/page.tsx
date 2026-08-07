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
      <section className="relative overflow-hidden rounded-3xl bg-neutral-950 text-white shadow-2xl">
        {/* Decorative Background Gradients */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-brand-600/30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 rounded-full bg-fuchsia-600/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid lg:grid-cols-12 gap-8 px-6 sm:px-10 py-12 lg:py-16 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-brand-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Colección 2026 · Moda & Tecnología</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1]">
              Tu estilo y tecnología, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-300 via-fuchsia-300 to-amber-300 bg-clip-text text-transparent">
                al más alto nivel.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 max-w-xl font-normal leading-relaxed">
              Descubrí una selección exclusiva de indumentaria urbana y los mejores modelos de iPhones. Calidad garantizada, envíos rápidos a todo el país y financiación en cuotas.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <Link href="/productos">
                <Button size="lg" className="w-full sm:w-auto font-bold shadow-lg shadow-brand-600/30">
                  <ShoppingBag className="w-5 h-5 mr-2" /> Comprar Ahora
                </Button>
              </Link>
              <Link href="/productos?filter=tech">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15">
                  <Flame className="w-5 h-5 mr-2 text-amber-400" /> Ver Ofertas
                </Button>
              </Link>
            </div>

            {/* Quick Stats Ticker */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full max-w-md">
              <div>
                <span className="text-xl sm:text-2xl font-black text-white">+10.000</span>
                <p className="text-[11px] font-medium text-neutral-400">Clientes Felices</p>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-white">24/48h</span>
                <p className="text-[11px] font-medium text-neutral-400">Envíos Rápidos</p>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-white">4.9 ★</span>
                <p className="text-[11px] font-medium text-neutral-400">Calificación Promedio</p>
              </div>
            </div>
          </div>

          {/* Right Hero Cards Showcase */}
          <div className="lg:col-span-5 hidden lg:flex flex-col gap-4 relative">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 shadow-xl hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-brand-500/20 text-brand-300">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">iPhones Seleccionados</h4>
                  <p className="text-xs text-neutral-300">Nuevos y Reacondicionados A+</p>
                </div>
              </div>
              <span className="inline-block text-xs font-bold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-full">
                Hasta 12 cuotas sin interés
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 shadow-xl ml-8 hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-fuchsia-500/20 text-fuchsia-300">
                  <Shirt className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Indumentaria Premium</h4>
                  <p className="text-xs text-neutral-300">Algodón 100% & Diseños Exclusivos</p>
                </div>
              </div>
              <span className="inline-block text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-full">
                Envío Gratis desde $50.000
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* --- STORE BENEFITS SECTION --- */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Truck, title: "Envío Rápido", desc: "Entrega asegurada en 24 a 48 hs", color: "text-brand-600 bg-brand-50" },
          { icon: CreditCard, title: "Cuotas Sin Interés", desc: "Hasta 12 cuotas con todas las tarjetas", color: "text-emerald-600 bg-emerald-50" },
          { icon: ShieldCheck, title: "Garantía Oficial", desc: "Garantía en todos los productos", color: "text-amber-600 bg-amber-50" },
          { icon: Headphones, title: "Soporte 24/7", desc: "Atención al cliente personalizada", color: "text-indigo-600 bg-indigo-50" },
        ].map((benefit, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-2xs hover:border-brand-200 transition-colors"
          >
            <div className={`p-3 rounded-2xl ${benefit.color} mb-3`}>
              <benefit.icon className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-neutral-900 text-sm">{benefit.title}</h4>
            <p className="text-xs text-neutral-500 mt-1 leading-snug">{benefit.desc}</p>
          </div>
        ))}
      </section>

      {/* --- CATEGORY CARDS SECTION --- */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-neutral-900 tracking-tight">Explorar Categorías</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Encontrá lo que buscas según tu preferencia</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/productos?filter=apparel"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="relative z-10 flex flex-col justify-between h-full min-h-[180px]">
              <div>
                <Badge variant="brand" className="mb-3 bg-brand-500/20 text-brand-300 border-none">
                  Moda urbana
                </Badge>
                <h3 className="text-2xl font-extrabold text-white group-hover:text-brand-300 transition-colors">
                  Moda & Indumentaria
                </h3>
                <p className="text-xs text-neutral-300 mt-1 max-w-xs">
                  Buzos, remeras y accesorios diseñados con materiales de máxima calidad.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-brand-300 mt-6 group-hover:translate-x-1 transition-transform">
                Ver Colección de Ropa <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
            <Shirt className="absolute -bottom-6 -right-6 w-44 h-44 text-white/5 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
          </Link>

          <Link
            href="/productos?filter=tech"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-950 via-brand-900 to-neutral-900 p-8 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="relative z-10 flex flex-col justify-between h-full min-h-[180px]">
              <div>
                <Badge variant="brand" className="mb-3 bg-fuchsia-500/20 text-fuchsia-300 border-none">
                  Apple Tech
                </Badge>
                <h3 className="text-2xl font-extrabold text-white group-hover:text-fuchsia-300 transition-colors">
                  iPhones & Tecnología
                </h3>
                <p className="text-xs text-neutral-300 mt-1 max-w-xs">
                  Modelos de iPhone probados y garantizados con la mejor relación calidad-precio.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-fuchsia-300 mt-6 group-hover:translate-x-1 transition-transform">
                Ver Modelos de iPhone <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
            <Smartphone className="absolute -bottom-6 -right-6 w-44 h-44 text-white/5 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
          </Link>
        </div>
      </section>

      {/* --- FEATURED PRODUCTS CATALOG --- */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Zap className="w-4 h-4" /> Catálogo Destacado
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
              Los imperdibles de la tienda
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-neutral-100 border border-neutral-200/60 shrink-0">
            {[
              { id: "all", label: "Todos" },
              { id: "apparel", label: "Moda" },
              { id: "tech", label: "Tecnología" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "all" | "apparel" | "tech")}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-neutral-900 shadow-xs"
                    : "text-neutral-500 hover:text-neutral-900"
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
            <Button variant="outline" size="lg" className="rounded-2xl font-bold">
              Ver todos los productos <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* --- FLASH DEALS HIGHLIGHT --- */}
      {flashDeals.length > 0 && (
        <section className="rounded-3xl bg-gradient-to-r from-rose-500 via-brand-600 to-fuchsia-600 p-1">
          <div className="rounded-[22px] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Flame className="w-6 h-6 text-rose-500 fill-rose-500" />
                <h3 className="text-xl font-black text-neutral-900">Ofertas de Tiempo Limitado</h3>
              </div>
              <Badge variant="sale" className="text-xs">
                ¡Hasta 20% OFF!
              </Badge>
            </div>
            <ProductGrid products={flashDeals} />
          </div>
        </section>
      )}

      {/* --- TESTIMONIALS / REVIEWS SECTION --- */}
      <section className="rounded-3xl bg-neutral-100/70 p-8 border border-neutral-200/60">
        <div className="text-center max-w-lg mx-auto mb-8">
          <h3 className="text-xl font-black text-neutral-900">Lo que dicen nuestros clientes</h3>
          <p className="text-xs text-neutral-500 mt-1">
            Experiencias reales de personas que compraron en TiendaInella
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Martín G.",
              city: "Buenos Aires",
              text: "Compré un iPhone 13 en impecable estado. Llegó en menos de 24 horas y con garantía. Excelente atención.",
              rating: 5,
              item: "iPhone 13 128GB",
            },
            {
              name: "Sofía R.",
              city: "Córdoba",
              text: "Los buzos hoodies son de una calidad suprema, súper abrigados y el calce perfecto. Vuelvo a comprar seguro.",
              rating: 5,
              item: "Hoodie Oversize Heavyweight",
            },
            {
              name: "Lucas P.",
              city: "Rosario",
              text: "Proceso de compra súper fluido y claro. La atención por soporte resolvió mis dudas con el pago en cuotas al instante.",
              rating: 5,
              item: "iPhone 15 Pro Max",
            },
          ].map((review, index) => (
            <div key={index} className="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-neutral-700 leading-relaxed italic">&quot;{review.text}&quot;</p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-neutral-900 text-xs">{review.name}</h5>
                  <span className="text-[10px] text-neutral-400">{review.city}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" /> Comprador verificado
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- NEWSLETTER SECTION --- */}
      <section className="rounded-3xl bg-neutral-900 text-white p-8 sm:p-12 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-4">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
            <Send className="w-6 h-6 text-brand-300" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-black">Sumate al Club Inella</h3>
          <p className="text-xs sm:text-sm text-neutral-300">
            Recibí cupones de descuento exclusivos, lanzamientos de indumentaria y ofertas relámpago antes que nadie.
          </p>

          {subscribed ? (
            <div className="p-4 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold text-sm animate-in zoom-in">
              ¡Gracias por suscribirte! Te enviamos un cupón de 10% OFF a tu correo. 🎉
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full max-w-md mt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Tu correo electrónico..."
                className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-neutral-400 text-sm outline-none focus:border-brand-400 flex-1"
              />
              <Button type="submit" className="font-bold shrink-0">
                Suscribirme
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
