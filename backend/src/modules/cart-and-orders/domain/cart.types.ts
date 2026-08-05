export type CartItemType = "apparel" | "tech";

export interface CartItem {
  id: string;
  type: CartItemType;
  productId: string;
  /** ApparelVariant.id for "apparel" items, iPhoneVariant.id for "tech" items */
  variantId: string;
  quantity: number;
  unitPrice: number;
}

export interface AddCartItemInput {
  type: CartItemType;
  productId: string;
  variantId: string;
  quantity: number;
}

/** Internal repository input once the use-case has resolved the variant's current price. */
export type AddCartItemWithPrice = AddCartItemInput & { unitPrice: number };

export interface CartTotals {
  subtotal: number;
  itemCount: number;
}
