"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  User,
  MapPin,
  Truck,
  CreditCard,
  Check,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { selectItemCount, selectSubtotal, useCartStore } from "../../store/cart-store";
import { checkout } from "../../lib/api/orders";
import { getShippingQuote } from "../../lib/api/shipping";
import { getGuestId } from "../../lib/guest-id";
import { formatPrice } from "../../lib/format";
import { FormField } from "../../components/form-field";
import { ErrorBanner } from "../../components/error-banner";
import { EmptyState } from "../../components/empty-state";
import { LoadingSpinner } from "../../components/loading-spinner";
import { ApiError } from "../../lib/api/client";
import { Order } from "../../lib/types/order";
import { Button } from "../../components/ui/button";

const WEIGHT_PER_ITEM_GRAMS = 350;
const DEFAULT_SHIPPING_COST = 3500;
const ADMIN_WHATSAPP_NUMBER = "542645703023";

const ORDER_STATUS_LABEL: Record<string, string> = {
  pending_payment: "Pendiente de Pago",
  paid: "Pagado",
  processing: "En Preparación",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const cartLoading = useCartStore((state) => state.loading);
  const refresh = useCartStore((state) => state.refresh);
  const clearLocal = useCartStore((state) => state.clearLocal);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [savedItems, setSavedItems] = useState(items);
  const [shippingCost, setShippingCost] = useState(DEFAULT_SHIPPING_COST);
  const [shippingOption, setShippingOption] = useState<"standard" | "express" | "pickup">("standard");
  const [paymentOption, setPaymentOption] = useState<"card" | "transfer" | "mercadopago">("card");
  const [quoting, setQuoting] = useState(false);

  // Form Fields State for Step Navigation
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("Argentina");

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      setSavedItems(items);
    }
  }, [items]);

  async function handlePostalCodeBlur(pc: string) {
    if (!pc) return;
    setQuoting(true);
    try {
      const quote = await getShippingQuote({
        destinationPostalCode: pc,
        weightGrams: Math.max(items.length, 1) * WEIGHT_PER_ITEM_GRAMS,
      });
      setShippingCost(quote.cost);
    } catch {
      // Keep fallback cost
    } finally {
      setQuoting(false);
    }
  }

  const subtotal = selectSubtotal(items.length > 0 ? items : savedItems);
  const itemCount = selectItemCount(items.length > 0 ? items : savedItems);

  const transferDiscount = paymentOption === "transfer" ? Math.round(subtotal * 0.1) : 0;
  const currentShippingCost = shippingOption === "pickup" ? 0 : shippingOption === "express" ? shippingCost + 2000 : shippingCost;
  const totalAmount = Math.max(0, subtotal - transferDiscount + currentShippingCost);

  if (cartLoading && items.length === 0 && !order) {
    return <LoadingSpinner label="Cargando datos del checkout..." />;
  }

  if (items.length === 0 && !order) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-center">
        <EmptyState
          title="No hay productos en el checkout"
          description="Agregá productos al carrito antes de proceder a pagar."
        />
        <div className="mt-6">
          <Link href="/productos">
            <Button size="lg" className="font-semibold bg-white text-black hover:bg-neutral-200">
              Explorar productos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Generate WhatsApp message for instant confirmation notification
  const generateWhatsAppUrl = () => {
    if (!order) return "#";
    const itemListText = (savedItems.length > 0 ? savedItems : items)
      .map((i) => `• ${i.name} (x${i.quantity}) - ${formatPrice(i.unitPrice * i.quantity)}`)
      .join("%0A");

    const message = `🛍️ *¡NUEVA COMPRA EN INLA!*%0A%0A` +
      `*Pedido:* %23${order.id}%0A` +
      `*Cliente:* ${fullName || "Cliente"}%0A` +
      `*Email:* ${email}%0A` +
      `*Teléfono:* ${phone}%0A` +
      `*Dirección:* ${street}, ${city}, ${state}%0A%0A` +
      `*Productos:*%0A${itemListText}%0A%0A` +
      `*Total Final:* ${formatPrice(order.shippingCost + subtotal - transferDiscount)}%0A` +
      `*Método Pago:* ${paymentOption === "transfer" ? "Transferencia Bancaria" : paymentOption === "card" ? "Tarjeta de Crédito" : "Mercado Pago"}`;

    return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${message}`;
  };

  // --- PASO 5: CONFIRMACIÓN Y RECIBO DE COMPRA ---
  if (order) {
    const waUrl = generateWhatsAppUrl();

    return (
      <div className="mx-auto max-w-2xl py-8">
        <div className="rounded-xl bg-[#111111] border border-[#202020] p-8 sm:p-10 shadow-2xl text-center flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 flex items-center justify-center shadow-lg">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">¡Pedido Confirmado!</span>
            <h1 className="text-3xl font-bold text-white mt-1">¡Gracias por tu compra!</h1>
            <p className="text-xs text-neutral-400 mt-1">
              Tu pedido fue registrado en el sistema. Hacé clic abajo para enviar la notificación a nuestro WhatsApp.
            </p>
          </div>

          <div className="w-full rounded-lg bg-[#181818] border border-[#202020] p-5 text-left text-xs space-y-3">
            <div className="flex justify-between border-b border-[#202020] pb-2">
              <span className="text-neutral-400 font-medium">Número de Pedido:</span>
              <span className="font-mono font-bold text-white">{order.id}</span>
            </div>
            <div className="flex justify-between border-b border-[#202020] pb-2">
              <span className="text-neutral-400 font-medium">Estado:</span>
              <span className="font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                {ORDER_STATUS_LABEL[order.status] ?? order.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400 font-medium">Total Pagado:</span>
              <span className="font-bold text-white text-sm">{formatPrice(order.shippingCost + subtotal - transferDiscount)}</span>
            </div>
          </div>

          {/* Instant WhatsApp Notification Direct Action */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-lg hover:scale-[1.01]"
          >
            <MessageCircle className="w-5 h-5 fill-white/10" />
            Enviar Confirmación por WhatsApp al (+54 264 570-3023)
          </a>

          <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
            <Link href="/" className="w-full">
              <Button size="lg" variant="outline" className="w-full font-semibold border-[#333333] bg-[#181818] text-white hover:bg-[#202020]">
                Volver a la Tienda INLA
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  async function handleSubmitOrder() {
    setError(null);
    setSubmitting(true);

    try {
      const result = await checkout(getGuestId(), {
        shippingAddress: {
          fullName,
          street,
          city,
          state,
          postalCode,
          country,
        },
        shippingCost: currentShippingCost,
      });

      // Instantly open WhatsApp confirmation message in new window
      const itemListText = (items.length > 0 ? items : savedItems)
        .map((i) => `• ${i.name} (x${i.quantity}) - ${formatPrice(i.unitPrice * i.quantity)}`)
        .join("%0A");

      const message = `🛍️ *¡NUEVA COMPRA EN INLA!*%0A%0A` +
        `*Pedido:* %23${result.id}%0A` +
        `*Cliente:* ${fullName || "Cliente"}%0A` +
        `*Email:* ${email}%0A` +
        `*Teléfono:* ${phone}%0A` +
        `*Dirección:* ${street}, ${city}, ${state}%0A%0A` +
        `*Productos:*%0A${itemListText}%0A%0A` +
        `*Total Final:* ${formatPrice(result.shippingCost + subtotal - transferDiscount)}%0A` +
        `*Método Pago:* ${paymentOption === "transfer" ? "Transferencia Bancaria" : paymentOption === "card" ? "Tarjeta de Crédito" : "Mercado Pago"}`;

      const waDirectUrl = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${message}`;
      window.open(waDirectUrl, "_blank");

      setOrder(result);
      setCurrentStep(5);
      clearLocal();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? `No se pudo completar el pedido: ${err.message}`
          : "No se pudo completar el pedido."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const steps = [
    { num: 1, title: "Datos Personales", icon: User },
    { num: 2, title: "Dirección", icon: MapPin },
    { num: 3, title: "Envío", icon: Truck },
    { num: 4, title: "Pago", icon: CreditCard },
  ];

  return (
    <div className="flex flex-col gap-8 pb-16">
      {/* Wizard Progress Indicator Bar */}
      <div className="rounded-xl bg-[#111111] text-white border border-[#202020] p-6 sm:p-8">
        <h1 className="text-xl sm:text-2xl font-bold mb-6 text-center">Finalizar Compra (Invitado)</h1>

        <div className="grid grid-cols-4 gap-2 max-w-2xl mx-auto">
          {steps.map((s) => {
            const isActive = currentStep === s.num;
            const isCompleted = currentStep > s.num;
            const Icon = s.icon;

            return (
              <div key={s.num} className="flex flex-col items-center text-center gap-2">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs transition-all border ${
                    isCompleted
                      ? "bg-emerald-950/60 text-emerald-400 border-emerald-800/40"
                      : isActive
                      ? "bg-[#202020] text-white border-neutral-500 shadow-md"
                      : "bg-[#181818] text-neutral-400 border-[#202020]"
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span
                  className={`text-[11px] font-medium hidden sm:inline ${
                    isActive ? "text-white" : "text-neutral-400"
                  }`}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Interactive Wizard Form (8 Cols) */}
        <div className="lg:col-span-8 rounded-xl bg-[#111111] border border-[#202020] p-6 sm:p-8 shadow-md flex flex-col gap-6">
          {error && <ErrorBanner message={error} />}

          {/* STEP 1: DATOS PERSONALES */}
          {currentStep === 1 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-[#181818] pb-3">
                <User className="w-5 h-5 text-white" />
                <h2 className="text-lg font-bold text-white">Paso 1: Datos Personales</h2>
              </div>

              <FormField
                id="fullName"
                label="Nombre y Apellido completo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ej: Juan Pérez"
                required
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  id="email"
                  type="email"
                  label="Correo Electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  required
                />
                <FormField
                  id="phone"
                  type="tel"
                  label="Teléfono / WhatsApp"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+54 264 570-3023"
                  required
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button
                  onClick={() => {
                    if (fullName && email) setCurrentStep(2);
                  }}
                  disabled={!fullName || !email}
                  className="font-semibold bg-white text-black hover:bg-neutral-200"
                >
                  Continuar a Dirección <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: DIRECCIÓN DE ENTREGA */}
          {currentStep === 2 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-[#181818] pb-3">
                <MapPin className="w-5 h-5 text-white" />
                <h2 className="text-lg font-bold text-white">Paso 2: Dirección de Entrega</h2>
              </div>

              <FormField
                id="street"
                label="Calle y Número"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Ej: Av. Libertador 1234"
                required
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  id="city"
                  label="Ciudad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ej: San Juan"
                  required
                />
                <FormField
                  id="state"
                  label="Provincia"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Ej: San Juan"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  id="postalCode"
                  label="Código Postal"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  onBlur={(e) => handlePostalCodeBlur(e.target.value)}
                  placeholder="Ej: 5400"
                  required
                />
                <FormField
                  id="country"
                  label="País"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                />
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="outline" className="border-[#333333] bg-[#181818] text-white" onClick={() => setCurrentStep(1)}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                </Button>
                <Button
                  onClick={() => {
                    if (street && city && postalCode) setCurrentStep(3);
                  }}
                  disabled={!street || !city || !postalCode}
                  className="font-semibold bg-white text-black hover:bg-neutral-200"
                >
                  Continuar a Envío <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: MÉTODO DE ENVÍO */}
          {currentStep === 3 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-[#181818] pb-3">
                <Truck className="w-5 h-5 text-white" />
                <h2 className="text-lg font-bold text-white">Paso 3: Método de Envío</h2>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { id: "standard", title: "Envío Estándar a Domicilio", desc: "Entrega en 2 a 4 días hábiles", cost: shippingCost },
                  { id: "express", title: "Envío Express Prioritario", desc: "Entrega asegurada en 24 horas", cost: shippingCost + 2000 },
                  { id: "pickup", title: "Retiro en Punto de Entrega", desc: "Retirá sin costo por nuestra sucursal", cost: 0 },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    onClick={() => setShippingOption(opt.id as any)}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      shippingOption === opt.id
                        ? "border-[#333333] bg-[#181818]"
                        : "border-[#202020] bg-[#111111] hover:bg-[#181818]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingOption"
                        checked={shippingOption === opt.id}
                        onChange={() => setShippingOption(opt.id as any)}
                        className="accent-white w-4 h-4"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-white">{opt.title}</h4>
                        <p className="text-xs text-neutral-400">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="font-bold text-sm text-white">
                      {opt.cost === 0 ? "GRATIS" : formatPrice(opt.cost)}
                    </span>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="outline" className="border-[#333333] bg-[#181818] text-white" onClick={() => setCurrentStep(2)}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                </Button>
                <Button onClick={() => setCurrentStep(4)} className="font-semibold bg-white text-black hover:bg-neutral-200">
                  Continuar a Pago <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: MÉTODO DE PAGO */}
          {currentStep === 4 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-[#181818] pb-3">
                <CreditCard className="w-5 h-5 text-white" />
                <h2 className="text-lg font-bold text-white">Paso 4: Método de Pago</h2>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { id: "card", title: "Tarjeta de Crédito / Débito", desc: "Pago directo y seguro" },
                  { id: "transfer", title: "Transferencia Bancaria", desc: "🎉 Obtené 10% OFF EXTRA inmediato" },
                  { id: "mercadopago", title: "Mercado Pago (Preparado)", desc: "Preparado para integración posterior" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    onClick={() => setPaymentOption(opt.id as any)}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentOption === opt.id
                        ? "border-[#333333] bg-[#181818]"
                        : "border-[#202020] bg-[#111111] hover:bg-[#181818]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentOption"
                        checked={paymentOption === opt.id}
                        onChange={() => setPaymentOption(opt.id as any)}
                        className="accent-white w-4 h-4"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-white">{opt.title}</h4>
                        <p className="text-xs text-neutral-400">{opt.desc}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="outline" className="border-[#333333] bg-[#181818] text-white" onClick={() => setCurrentStep(3)}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                </Button>
                <Button
                  onClick={handleSubmitOrder}
                  isLoading={submitting}
                  className="font-bold text-base px-8 py-3 bg-[#25D366] hover:bg-emerald-500 text-white shadow-xl flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 fill-white/20" />
                  Confirmar y Notificar por WhatsApp ({formatPrice(totalAmount)})
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Items Summary (4 Cols) */}
        <div className="lg:col-span-4 rounded-xl bg-[#111111] border border-[#202020] p-6 shadow-md flex flex-col gap-4 sticky top-24">
          <h3 className="font-bold text-white text-base border-b border-[#181818] pb-3">
            Resumen ({itemCount} productos)
          </h3>

          <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
            {(items.length > 0 ? items : savedItems).map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-white truncate">{item.name}</p>
                  <p className="text-neutral-400 font-normal">Cant: {item.quantity}</p>
                </div>
                <span className="font-bold text-white shrink-0">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-3 border-t border-[#181818] text-xs font-medium text-neutral-400">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-white">{formatPrice(subtotal)}</span>
            </div>

            {transferDiscount > 0 && (
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Descuento Transferencia (10%)</span>
                <span>-{formatPrice(transferDiscount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Envío</span>
              <span className="font-bold text-white">
                {currentShippingCost === 0 ? "GRATIS" : formatPrice(currentShippingCost)}
              </span>
            </div>

            <div className="flex justify-between border-t border-[#181818] pt-3 text-base font-bold text-white">
              <span>Total Final</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400 font-medium pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Compra protegida y stock reservado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
