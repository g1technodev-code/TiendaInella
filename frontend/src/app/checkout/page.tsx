"use client";

import { FormEvent, useEffect, useState } from "react";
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

const WEIGHT_PER_ITEM_GRAMS = 350;
const DEFAULT_SHIPPING_COST = 3500;

const ORDER_STATUS_LABEL: Record<string, string> = {
  pending_payment: "Pendiente de pago",
  paid: "Pagado",
  processing: "En preparación",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const cartLoading = useCartStore((state) => state.loading);
  const refresh = useCartStore((state) => state.refresh);
  const clearLocal = useCartStore((state) => state.clearLocal);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [shippingCost, setShippingCost] = useState(DEFAULT_SHIPPING_COST);
  const [quoting, setQuoting] = useState(false);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handlePostalCodeBlur(postalCode: string) {
    if (!postalCode) return;

    setQuoting(true);
    try {
      const quote = await getShippingQuote({
        destinationPostalCode: postalCode,
        weightGrams: Math.max(items.length, 1) * WEIGHT_PER_ITEM_GRAMS,
      });
      setShippingCost(quote.cost);
    } catch {
      // Keep the default estimate if the live quote fails.
    } finally {
      setQuoting(false);
    }
  }

  if (cartLoading && items.length === 0 && !order) {
    return <LoadingSpinner label="Cargando carrito..." />;
  }

  if (items.length === 0 && !order) {
    return (
      <EmptyState
        title="No hay nada para pagar"
        description="Agregá productos al carrito antes de ir al checkout."
      />
    );
  }

  if (order) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <h1 className="text-xl font-bold text-green-800">¡Pedido confirmado!</h1>
        <p className="mt-2 text-sm text-green-700">Número de pedido: {order.id}</p>
        <p className="mt-1 text-sm font-medium text-green-800">
          Estado: {ORDER_STATUS_LABEL[order.status] ?? order.status}
        </p>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const result = await checkout(getGuestId(), {
        shippingAddress: {
          fullName: String(formData.get("fullName")),
          street: String(formData.get("street")),
          city: String(formData.get("city")),
          state: String(formData.get("state")),
          postalCode: String(formData.get("postalCode")),
          country: String(formData.get("country")),
        },
        shippingCost,
      });
      setOrder(result);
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

  const subtotal = selectSubtotal(items);
  const itemCount = selectItemCount(items);

  return (
    <div className="grid gap-8 sm:grid-cols-3">
      <form onSubmit={handleSubmit} className="sm:col-span-2 flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white p-5">
        <h1 className="text-xl font-bold text-neutral-900">Datos de envío</h1>
        {error && <ErrorBanner message={error} />}
        <FormField id="fullName" name="fullName" label="Nombre completo" required />
        <FormField id="street" name="street" label="Calle y número" required />
        <div className="grid grid-cols-2 gap-4">
          <FormField id="city" name="city" label="Ciudad" required />
          <FormField id="state" name="state" label="Provincia" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="postalCode"
            name="postalCode"
            label="Código postal"
            required
            onBlur={(e) => handlePostalCodeBlur(e.target.value)}
          />
          <FormField id="country" name="country" label="País" defaultValue="Argentina" required />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-lg bg-brand-600 px-4 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {submitting ? "Procesando..." : "Confirmar pedido"}
        </button>
      </form>

      <div className="rounded-xl border border-neutral-200 bg-white p-5">
        <h2 className="font-semibold text-neutral-900">Resumen</h2>
        <div className="mt-3 flex justify-between text-sm text-neutral-600">
          <span>Productos ({itemCount})</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm text-neutral-600">
          <span>Envío{quoting ? " (calculando...)" : ""}</span>
          <span>{formatPrice(shippingCost)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-neutral-200 pt-3 font-semibold text-neutral-900">
          <span>Total</span>
          <span>{formatPrice(subtotal + shippingCost)}</span>
        </div>
      </div>
    </div>
  );
}
