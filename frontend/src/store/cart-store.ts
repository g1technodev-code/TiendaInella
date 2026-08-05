import { create } from "zustand";
import { ApiError } from "../lib/api/client";
import {
  AddCartItemPayload,
  BackendCartItem,
  addCartItem,
  getCart,
  removeCartItem,
  updateCartItemQuantity,
} from "../lib/api/cart";
import { getApparelProductById } from "../lib/api/apparel";
import { getTechProductById } from "../lib/api/tech";
import { apparelVariantLabel, techVariantLabel } from "../lib/product-helpers";
import { getGuestId } from "../lib/guest-id";
import { CartLineItem } from "../lib/types/cart";
import { ApparelProduct } from "../lib/types/apparel";
import { TechProduct } from "../lib/types/tech";

interface CartState {
  items: CartLineItem[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  addItem: (input: Omit<AddCartItemPayload, "quantity">, quantity?: number) => Promise<void>;
  setQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearLocal: () => void;
}

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

async function enrichItems(items: BackendCartItem[]): Promise<CartLineItem[]> {
  const productCache = new Map<string, ApparelProduct | TechProduct>();
  const enriched: CartLineItem[] = [];

  for (const item of items) {
    const cacheKey = `${item.type}:${item.productId}`;
    let product = productCache.get(cacheKey);
    if (!product) {
      product =
        item.type === "apparel"
          ? await getApparelProductById(item.productId)
          : await getTechProductById(item.productId);
      productCache.set(cacheKey, product);
    }

    const variant = product.variants.find((v) => v.id === item.variantId);

    let variantLabel = "Variante no disponible";
    let swatchColor = "#8b5cf6";

    if (variant) {
      if (item.type === "apparel") {
        const apparelVariant = variant as ApparelProduct["variants"][number];
        variantLabel = apparelVariantLabel(apparelVariant);
        swatchColor = apparelVariant.attributes.hexColor;
      } else {
        variantLabel = techVariantLabel(variant as TechProduct["variants"][number]);
        swatchColor = "#111827";
      }
    }

    enriched.push({
      id: item.id,
      type: item.type,
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      name: product.name,
      variantLabel,
      stock: variant?.stock ?? 0,
      swatchColor,
    });
  }

  return enriched;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  loading: false,
  error: null,

  refresh: async () => {
    set({ loading: true, error: null });
    try {
      const cart = await getCart(getGuestId());
      const items = await enrichItems(cart.items);
      set({ items, loading: false });
    } catch (err) {
      set({ loading: false, error: errorMessage(err, "No pudimos cargar el carrito.") });
    }
  },

  addItem: async (input, quantity = 1) => {
    set({ error: null });
    try {
      await addCartItem(getGuestId(), { ...input, quantity });
      await get().refresh();
    } catch (err) {
      const message = errorMessage(err, "No pudimos agregar el producto.");
      set({ error: message });
      throw new Error(message);
    }
  },

  setQuantity: async (itemId, quantity) => {
    set({ error: null });
    try {
      await updateCartItemQuantity(getGuestId(), itemId, quantity);
      await get().refresh();
    } catch (err) {
      set({ error: errorMessage(err, "No pudimos actualizar la cantidad.") });
    }
  },

  removeItem: async (itemId) => {
    set({ error: null });
    try {
      await removeCartItem(getGuestId(), itemId);
      await get().refresh();
    } catch (err) {
      set({ error: errorMessage(err, "No pudimos quitar el producto.") });
    }
  },

  clearLocal: () => set({ items: [] }),
}));

export function selectSubtotal(items: CartLineItem[]): number {
  return items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}

export function selectItemCount(items: CartLineItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}
