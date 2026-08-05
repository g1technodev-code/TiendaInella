import { Prisma, PrismaClient, ProductType, OrderStatus as PrismaOrderStatus } from "@prisma/client";
import { prisma } from "../../../../shared/infrastructure/database/prisma-client";
import { Order } from "../../domain/order.entity";
import { OrderRepository } from "../../domain/order.repository";
import { OrderStatus } from "../../domain/order-status.enum";
import { CartItemType } from "../../domain/cart.types";
import { CreateOrderInput, OrderItem, ShippingAddress } from "../../domain/order.types";

type OrderWithItems = Prisma.OrderGetPayload<{
  include: { items: { include: { variant: { include: { product: true } } } } };
}>;

const STATUS_TO_PRISMA: Record<OrderStatus, PrismaOrderStatus> = {
  [OrderStatus.PENDING_PAYMENT]: PrismaOrderStatus.PENDING_PAYMENT,
  [OrderStatus.PAID]: PrismaOrderStatus.PAID,
  [OrderStatus.PROCESSING]: PrismaOrderStatus.PROCESSING,
  [OrderStatus.SHIPPED]: PrismaOrderStatus.SHIPPED,
  [OrderStatus.DELIVERED]: PrismaOrderStatus.DELIVERED,
  [OrderStatus.CANCELLED]: PrismaOrderStatus.CANCELLED,
};

const STATUS_FROM_PRISMA: Record<PrismaOrderStatus, OrderStatus> = {
  PENDING_PAYMENT: OrderStatus.PENDING_PAYMENT,
  PAID: OrderStatus.PAID,
  PROCESSING: OrderStatus.PROCESSING,
  SHIPPED: OrderStatus.SHIPPED,
  DELIVERED: OrderStatus.DELIVERED,
  CANCELLED: OrderStatus.CANCELLED,
};

/** Order.userId is a plain string (guest id or real user id), same as Cart — guest checkout is supported. */
export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async findById(id: string): Promise<Order | null> {
    const row = await this.client.order.findUnique({
      where: { id },
      include: { items: { include: { variant: { include: { product: true } } } } },
    });

    return row ? this.toDomain(row) : null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    const rows = await this.client.order.findMany({
      where: { userId },
      include: { items: { include: { variant: { include: { product: true } } } } },
      orderBy: { createdAt: "desc" },
    });

    return rows.map((row) => this.toDomain(row));
  }

  async create(input: CreateOrderInput): Promise<Order> {
    const row = await this.client.order.create({
      data: {
        userId: input.userId,
        shippingAddress: input.shippingAddress as unknown as Prisma.InputJsonValue,
        shippingCost: new Prisma.Decimal(input.shippingCost),
        items: {
          create: input.items.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            unitPrice: new Prisma.Decimal(item.unitPrice),
          })),
        },
      },
      include: { items: { include: { variant: { include: { product: true } } } } },
    });

    return this.toDomain(row);
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const row = await this.client.order.update({
      where: { id },
      data: { status: STATUS_TO_PRISMA[status] },
      include: { items: { include: { variant: { include: { product: true } } } } },
    });

    return this.toDomain(row);
  }

  private toDomain(row: OrderWithItems): Order {
    const items: OrderItem[] = row.items.map((item) => ({
      id: item.id,
      type: (item.variant.product.type === ProductType.APPAREL ? "apparel" : "tech") as CartItemType,
      productId: item.variant.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice: item.unitPrice.toNumber(),
    }));

    return new Order(
      row.id,
      row.userId,
      items,
      row.shippingAddress as unknown as ShippingAddress,
      row.shippingCost.toNumber(),
      STATUS_FROM_PRISMA[row.status],
      row.createdAt,
      row.updatedAt
    );
  }
}
