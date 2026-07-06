import type { Address } from "./user";

export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: Array<{
    productId: string;
    name: string;
    image: string;
    price: number;
    size: string;
    quantity: number;
  }>;
  shippingAddress: Address;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  trackingNumber?: string;
}
