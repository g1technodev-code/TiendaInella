import { CartItem, CartTotals } from "./cart.types";

export class Cart {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public items: CartItem[] = [],
    public updatedAt: Date = new Date()
  ) {}

  calculateTotals(): CartTotals {
    return this.items.reduce<CartTotals>(
      (totals, item) => ({
        subtotal: totals.subtotal + item.unitPrice * item.quantity,
        itemCount: totals.itemCount + item.quantity,
      }),
      { subtotal: 0, itemCount: 0 }
    );
  }
}
