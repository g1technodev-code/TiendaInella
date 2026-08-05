import { Prisma, PrismaClient, ProductType } from "@prisma/client";
import { prisma } from "../../../../shared/infrastructure/database/prisma-client";
import { NotFoundError, ValidationError } from "../../../../shared/errors/app-error";
import { Cart } from "../../domain/cart.entity";
import { CartRepository } from "../../domain/cart.repository";
import { AddCartItemWithPrice, CartItem, CartItemType } from "../../domain/cart.types";

type CartWithItems = Prisma.CartGetPayload<{
  include: { items: { include: { variant: { include: { product: true } } } } };
}>;

/** Cart.userId is a plain string (guest id or real user id) — carts don't require an account. */
export class PrismaCartRepository implements CartRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async findByUserId(userId: string): Promise<Cart | null> {
    const row = await this.client.cart.findUnique({
      where: { userId },
      include: { items: { include: { variant: { include: { product: true } } } } },
    });

    return row ? this.toDomain(row) : null;
  }

  async addItem(userId: string, item: AddCartItemWithPrice): Promise<Cart> {
    const cart = await this.client.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });

    const existing = await this.client.cartItem.findFirst({
      where: { cartId: cart.id, variantId: item.variantId },
    });

    if (existing) {
      await this.client.cartItem.update({
        where: { id: existing.id },
        data: {
          quantity: existing.quantity + item.quantity,
          unitPrice: new Prisma.Decimal(item.unitPrice),
        },
      });
    } else {
      await this.client.cartItem.create({
        data: {
          cartId: cart.id,
          variantId: item.variantId,
          quantity: item.quantity,
          unitPrice: new Prisma.Decimal(item.unitPrice),
        },
      });
    }

    return this.mustFindByUserId(userId);
  }

  async updateItemQuantity(userId: string, cartItemId: string, quantity: number): Promise<Cart> {
    const cart = await this.client.cart.findUnique({ where: { userId } });
    if (!cart) {
      throw new NotFoundError("Cart not found");
    }

    const item = await this.client.cartItem.findFirst({
      where: { id: cartItemId, cartId: cart.id },
      include: { variant: true },
    });
    if (!item) {
      throw new NotFoundError(`Cart item ${cartItemId} not found`);
    }

    if (item.variant.stock < quantity) {
      throw new ValidationError("Not enough stock available for this variant");
    }

    await this.client.cartItem.update({ where: { id: cartItemId }, data: { quantity } });

    return this.mustFindByUserId(userId);
  }

  async removeItem(userId: string, cartItemId: string): Promise<Cart> {
    const cart = await this.client.cart.findUnique({ where: { userId } });
    if (!cart) {
      throw new NotFoundError("Cart not found");
    }

    await this.client.cartItem.deleteMany({ where: { id: cartItemId, cartId: cart.id } });

    return this.mustFindByUserId(userId);
  }

  async clear(userId: string): Promise<void> {
    const cart = await this.client.cart.findUnique({ where: { userId } });
    if (!cart) return;

    await this.client.cartItem.deleteMany({ where: { cartId: cart.id } });
  }

  private async mustFindByUserId(userId: string): Promise<Cart> {
    const cart = await this.findByUserId(userId);
    if (!cart) {
      throw new NotFoundError("Cart not found");
    }
    return cart;
  }

  private toDomain(row: CartWithItems): Cart {
    const items: CartItem[] = row.items.map((item) => ({
      id: item.id,
      type: (item.variant.product.type === ProductType.APPAREL ? "apparel" : "tech") as CartItemType,
      productId: item.variant.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice: item.unitPrice.toNumber(),
    }));

    return new Cart(row.id, row.userId, items, row.updatedAt);
  }
}
