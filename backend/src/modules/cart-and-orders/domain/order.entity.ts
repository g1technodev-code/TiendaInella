import { OrderStatus } from "./order-status.enum";
import { OrderItem, ShippingAddress } from "./order.types";

export class Order {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public items: OrderItem[],
    public shippingAddress: ShippingAddress,
    public shippingCost: number,
    public status: OrderStatus = OrderStatus.PENDING_PAYMENT,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get subtotal(): number {
    return this.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
  }

  get total(): number {
    return this.subtotal + this.shippingCost;
  }
}
