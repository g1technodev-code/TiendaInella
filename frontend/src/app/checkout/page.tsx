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
  Sparkles,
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

  const subtotal = selectSubtotal(items);
  const itemCount = selectItemCount(items);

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
            <Button size="lg" className="font-bold">
              Explorar productos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // --- PASO 5: CONFIRMACIÓN Y RECIBO DE COMPRA ---
  if (order) {
    return (
      <div className="mx-auto max-w-2xl py-8">
        <div className="rounded-3xl bg-white border border-neutral-200/80 p-8 sm:p-10 shadow-xl text-center flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">¡Pedido Exitoso!</span>
            <h1 className="text-3xl font-black text-neutral-900 mt-1">¡Gracias por tu compra!</h1>
            <p className="text-xs text-neutral-500 mt-1">
              Enviamos un correo de confirmación con los detalles del envío.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-neutral-50 border border-neutral-200/60 p-5 text-left text-xs space-y-3">
            <div className="flex justify-between border-b border-neutral-200/60 pb-2">
              <span className="text-neutral-500 font-semibold">Número de Pedido:</span>
              <span className="font-bold text-neutral-900">{order.id}</span>
            </div>
            <div className="flex justify-between border-b border-neutral-200/60 pb-2">
              <span className="text-neutral-500 font-semibold">Estado:</span>
              <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                {ORDER_STATUS_LABEL[order.status] ?? order.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 font-semibold">Total Pagado:</span>
              <span className="font-black text-neutral-900 text-sm">{formatPrice(order.shippingCost + subtotal - transferDiscount)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
            <Link href="/" className="w-full">
              <Button size="lg" className="w-full font-bold">
                Volver a la Tienda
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
      <div className="rounded-3xl bg-neutral-900 text-white p-6 sm:p-8">
        <h1 className="text-xl sm:text-2xl font-black mb-6 text-center">Checkout Seguro</h1>

        <div className="grid grid-cols-4 gap-2 max-w-2xl mx-auto">
          {steps.map((s) => {
            const isActive = currentStep === s.num;
            const isCompleted = currentStep > s.num;
            const Icon = s.icon;

            return (
              <div key={s.num} className="flex flex-col items-center text-center gap-2">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs transition-all ${
                    isCompleted
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                      : isActive
                      ? "bg-brand-600 text-white shadow-md shadow-brand-600/30 ring-4 ring-brand-600/20"
                      : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span
                  className={`text-[11px] font-semibold hidden sm:inline ${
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
        <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200/80 p-6 sm:p-8 shadow-xs flex flex-col gap-6">
          {error && <ErrorBanner message={error} />}

          {/* STEP 1: DATOS PERSONALES */}
          {currentStep === 1 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <User className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg font-black text-neutral-900">Paso 1: Datos Personales</h2>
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
                  placeholder="+54 11 1234-5678"
                  required
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button
                  onClick={() => {
                    if (fullName && email) setCurrentStep(2);
                  }}
                  disabled={!fullName || !email}
                  className="font-bold"
                >
                  Continuar a Dirección <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: DIRECCIÓN DE ENTREGA */}
          {currentStep === 2 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <MapPin className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg font-black text-neutral-900">Paso 2: Dirección de Entrega</h2>
              </div>

              <FormField
                id="street"
                label="Calle y Número"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Ej: Av. Corrientes 1234, Piso 4 Dep B"
                required
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  id="city"
                  label="Ciudad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ej: Buenos Aires"
                  required
                />
                <FormField
                  id="state"
                  label="Provincia"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Ej: CABA"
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
                  placeholder="Ej: C1043"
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
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                </Button>
                <Button
                  onClick={() => {
                    if (street && city && postalCode) setCurrentStep(3);
                  }}
                  disabled={!street || !city || !postalCode}
                  className="font-bold"
                >
                  Continuar a Envío <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: MÉTODO DE ENVÍO */}
          {currentStep === 3 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <Truck className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg font-black text-neutral-900">Paso 3: Método de Envío</h2>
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
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      shippingOption === opt.id
                        ? "border-brand-600 bg-brand-50/50 shadow-xs"
                        : "border-neutral-200/80 bg-neutral-50 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingOption"
                        checked={shippingOption === opt.id}
                        onChange={() => setShippingOption(opt.id as any)}
                        className="accent-brand-600 w-4 h-4"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-neutral-900">{opt.title}</h4>
                        <p className="text-xs text-neutral-500">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="font-black text-sm text-neutral-900">
                      {opt.cost === 0 ? "GRATIS" : formatPrice(opt.cost)}
                    </span>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="outline" onClick={() => setCurrentStep(2)}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                </Button>
                <Button onClick={() => setCurrentStep(4)} className="font-bold">
                  Continuar a Pago <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: MÉTODO DE PAGO */}
          {currentStep === 4 && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <CreditCard className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg font-black text-neutral-900">Paso 4: Método de Pago</h2>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { id: "card", title: "Tarjeta de Crédito / Débito", desc: "Hasta 12 cuotas sin interés con Visa/MasterCard" },
                  { id: "transfer", title: "Transferencia Bancaria directa", desc: "🎉 Obtené 10% OFF EXTRA inmediato" },
                  { id: "mercadopago", title: "MercadoPago", desc: "Dinero en cuenta o tarjeta de MercadoPago" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    onClick={() => setPaymentOption(opt.id as any)}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentOption === opt.id
                        ? "border-brand-600 bg-brand-50/50 shadow-xs"
                        : "border-neutral-200/80 bg-neutral-50 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentOption"
                        checked={paymentOption === opt.id}
                        onChange={() => setPaymentOption(opt.id as any)}
                        className="accent-brand-600 w-4 h-4"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-neutral-900">{opt.title}</h4>
                        <p className="text-xs text-neutral-500">{opt.desc}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="outline" onClick={() => setCurrentStep(3)}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver
                </Button>
                <Button
                  onClick={handleSubmitOrder}
                  isLoading={submitting}
                  className="font-extrabold text-base px-8 py-3.5 shadow-xl shadow-brand-600/30"
                >
                  Confirmar y Pagar ({formatPrice(totalAmount)})
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Items Summary (4 Cols) */}
        <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200/80 p-6 shadow-xs flex flex-col gap-4 sticky top-24">
          <h3 className="font-black text-neutral-900 text-base border-b border-neutral-100 pb-3">
            Resumen de Productos ({itemCount})
          </h3>

          <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-neutral-900 truncate">{item.name}</p>
                  <p className="text-neutral-400 font-medium">Cant: {item.quantity}</p>
                </div>
                <span className="font-bold text-neutral-900 shrink-0">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-3 border-t border-neutral-100 text-xs font-medium text-neutral-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-neutral-900">{formatPrice(subtotal)}</span>
            </div>

            {transferDiscount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Descuento Transferencia (10%)</span>
                <span>-{formatPrice(transferDiscount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Costo de Envío</span>
              <span className="font-bold text-neutral-900">
                {currentShippingCost === 0 ? "GRATIS" : formatPrice(currentShippingCost)}
              </span>
            </div>

            <div className="flex justify-between border-t border-neutral-100 pt-3 text-base font-black text-neutral-900">
              <span>Total Final</span>
              <span className="text-brand-600">{formatPrice(totalAmount)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1 text-[11px] text-neutral-400 font-medium pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Transacción 100% Encriptada y Segura</span>
          </div>
        </div>
      </div>
    </div>
  );
}
