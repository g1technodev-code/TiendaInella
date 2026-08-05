export type ProductType = "apparel" | "tech";

export interface CartLineItem {
  id: string;
  type: ProductType;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
  name: string;
  variantLabel: string;
  stock: number;
  swatchColor: string;
}
