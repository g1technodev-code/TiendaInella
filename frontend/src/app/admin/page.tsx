"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Users,
  AlertTriangle,
  TrendingUp,
  Settings,
  Plus,
  RefreshCw,
  Search,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Bell,
  Layers,
} from "lucide-react";
import { getApparelProducts } from "../../lib/api/apparel";
import { getTechProducts } from "../../lib/api/tech";
import { apparelToSummary, techToSummary, ProductSummary } from "../../lib/product-helpers";
import { formatPrice } from "../../lib/format";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

export default function AdminHomePage() {
  const [products, setProducts] = useState<ProductSummary[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "stock" | "orders" | "notifications">("overview");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    Promise.all([getApparelProducts(), getTechProducts()])
      .then(([apparel, tech]) => {
        setProducts([...apparel.map(apparelToSummary), ...tech.map(techToSummary)]);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  const lowStockProducts = products ? products.filter((p) => !p.inStock) : [];
  const inStockCount = products ? products.filter((p) => p.inStock).length : 0;

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#202020] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Panel de Control Administrativo
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Gestión General de la Tienda
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchData} className="border-[#333333] bg-[#181818] text-white hover:bg-[#202020]">
            <RefreshCw className="w-4 h-4 mr-2" /> Actualizar Datos
          </Button>
          <Link href="/admin/productos">
            <Button size="sm" className="bg-white text-black hover:bg-neutral-200 font-semibold">
              <Plus className="w-4 h-4 mr-1" /> Nuevo Producto
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-[#111111] border border-[#202020] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-400">Total Productos</span>
            <div className="p-2 rounded-lg bg-[#181818] border border-[#333333] text-white">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold text-white">{products ? products.length : 0}</span>
            <p className="text-[11px] text-neutral-400 mt-1">{inStockCount} en stock activo</p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#111111] border border-[#202020] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-400">Stock Crítico / Agotado</span>
            <div className="p-2 rounded-lg bg-rose-950/60 border border-rose-800/40 text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold text-rose-400">{lowStockProducts.length}</span>
            <p className="text-[11px] text-neutral-400 mt-1">Requieren reposición inmediata</p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#111111] border border-[#202020] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-400">Ventas Estimadas</span>
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/40 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold text-white">$ 2.450.000</span>
            <p className="text-[11px] text-emerald-400 mt-1">+14% este mes</p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#111111] border border-[#202020] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-400">Pedidos Registrados</span>
            <div className="p-2 rounded-lg bg-[#181818] border border-[#333333] text-white">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold text-white">28</span>
            <p className="text-[11px] text-neutral-400 mt-1">Invitados y usuarios</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-[#202020] overflow-x-auto no-scrollbar pb-2">
        {[
          { id: "overview", label: "Visión General", icon: Layers },
          { id: "products", label: "Gestión de Productos", icon: Package },
          { id: "stock", label: "Control de Stock", icon: AlertTriangle },
          { id: "notifications", label: "Email & WhatsApp", icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                isActive
                  ? "bg-[#181818] text-white border-[#333333]"
                  : "bg-[#111111] text-neutral-400 border-transparent hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: OVERVIEW & STOCK */}
      {activeTab === "overview" && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Table: Low Stock / Agotados */}
          <div className="lg:col-span-8 rounded-xl bg-[#111111] border border-[#202020] p-6 shadow-md">
            <div className="flex items-center justify-between border-b border-[#181818] pb-4 mb-4">
              <div>
                <h3 className="font-bold text-white text-base">Alerta de Productos sin Stock</h3>
                <p className="text-xs text-neutral-400">Productos con disponibilidad cero en el catálogo</p>
              </div>
              <Link href="/admin/productos" className="text-xs text-neutral-300 hover:text-white font-medium flex items-center">
                Administrar Todo <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="py-8 text-center text-xs text-neutral-400">
                ¡Excelente! Todos los productos del catálogo tienen stock disponible.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#202020] text-neutral-400">
                      <th className="py-3 px-2 font-medium">Producto</th>
                      <th className="py-3 px-2 font-medium">Tipo</th>
                      <th className="py-3 px-2 font-medium">Precio</th>
                      <th className="py-3 px-2 font-medium">Estado Stock</th>
                      <th className="py-3 px-2 font-medium text-right">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#181818]">
                    {lowStockProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#181818]/50 transition-colors">
                        <td className="py-3 px-2 font-semibold text-white">{p.name}</td>
                        <td className="py-3 px-2 text-neutral-400 capitalize">{p.type}</td>
                        <td className="py-3 px-2 font-mono text-white">{formatPrice(p.priceFrom)}</td>
                        <td className="py-3 px-2">
                          <Badge variant="outOfStock">Sin Stock</Badge>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <Link
                            href="/admin/productos"
                            className="text-xs font-semibold text-neutral-300 hover:text-white underline"
                          >
                            Editar
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Quick Config Sidebar */}
          <div className="lg:col-span-4 rounded-xl bg-[#111111] border border-[#202020] p-6 shadow-md flex flex-col gap-4">
            <h3 className="font-bold text-white text-base border-b border-[#181818] pb-3">
              Estado de Integraciones
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-[#181818] border border-[#202020] flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Mercado Pago</h4>
                  <p className="text-[11px] text-neutral-400">Arquitectura preparada</p>
                </div>
                <Badge variant="outline">Modo Sandbox</Badge>
              </div>

              <div className="p-3 rounded-lg bg-[#181818] border border-[#202020] flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Notificaciones Email</h4>
                  <p className="text-[11px] text-neutral-400">Nodemailer / Resend</p>
                </div>
                <Badge variant="success">Listo</Badge>
              </div>

              <div className="p-3 rounded-lg bg-[#181818] border border-[#202020] flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">WhatsApp Directo</h4>
                  <p className="text-[11px] text-neutral-400">Floating Button & API</p>
                </div>
                <Badge variant="success">Activo</Badge>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: PRODUCTS & STOCK */}
      {(activeTab === "products" || activeTab === "stock") && (
        <div className="rounded-xl bg-[#111111] border border-[#202020] p-6 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#181818] pb-4 mb-4">
            <div>
              <h3 className="font-bold text-white text-base">Catálogo General de Productos</h3>
              <p className="text-xs text-neutral-400">Gestión de precios, tipos y stock disponible</p>
            </div>
            <Link href="/admin/productos">
              <Button size="sm" className="bg-white text-black hover:bg-neutral-200 font-semibold">
                Gestionar en editor detallado <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#202020] text-neutral-400">
                  <th className="py-3 px-2 font-medium">Nombre</th>
                  <th className="py-3 px-2 font-medium">Categoría</th>
                  <th className="py-3 px-2 font-medium">Marca</th>
                  <th className="py-3 px-2 font-medium">Precio Base</th>
                  <th className="py-3 px-2 font-medium">Disponibilidad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#181818]">
                {products?.map((p) => (
                  <tr key={p.id} className="hover:bg-[#181818]/50 transition-colors">
                    <td className="py-3 px-2 font-semibold text-white">{p.name}</td>
                    <td className="py-3 px-2 text-neutral-400 capitalize">{p.type === "apparel" ? "Moda / Indumentaria" : "iPhone / Tecnología"}</td>
                    <td className="py-3 px-2 text-neutral-300">{p.brand}</td>
                    <td className="py-3 px-2 font-mono text-white">{formatPrice(p.priceFrom)}</td>
                    <td className="py-3 px-2">
                      {p.inStock ? (
                        <Badge variant="success">En Stock</Badge>
                      ) : (
                        <Badge variant="outOfStock">Agotado</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: NOTIFICATIONS ARCHITECTURE */}
      {activeTab === "notifications" && (
        <div className="rounded-xl bg-[#111111] border border-[#202020] p-6 shadow-md space-y-6">
          <div>
            <h3 className="font-bold text-white text-base">Estructura de Notificaciones Automáticas</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Servicios preparados para notificar al cliente y al administrador ante cada compra.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 rounded-lg bg-[#181818] border border-[#333333] space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-sm">Notificación por Email</h4>
                <Badge variant="success">Configurado en Backend</Badge>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Módulo `NotificationService.sendOrderEmailNotification()` integrado. Para enviar emails reales, agregá la credencial `EMAIL_API_KEY` o `RESEND_API_KEY` en tu `.env`.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#181818] border border-[#333333] space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-sm">Notificación por WhatsApp</h4>
                <Badge variant="success">Configurado en Backend</Badge>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Módulo `NotificationService.sendOrderWhatsAppNotification()` integrado. Para enviar mensajes directos por la API oficial, configurá `WHATSAPP_API_TOKEN` en tu `.env`.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
