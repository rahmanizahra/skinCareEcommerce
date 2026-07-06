import type { Order } from "@/types";

const pimg = (label: string) => `https://placehold.co/200x200/e6ede4/5c7a5e?text=${label}`;

export const mockOrders: Order[] = [
  {
    id: "ORD-2026-00142", date: "2026-07-02T14:30:00Z", status: "delivered",
    items: [
      { productId: "cln-001", name: "Gentle Milk Cleanser", image: pimg("Cleanser"), price: 36, size: "200ml", quantity: 1 },
      { productId: "ser-001", name: "Vitamin C Brightening Serum", image: pimg("Serum"), price: 62, size: "30ml", quantity: 1 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 98, tax: 8.09, shipping: 0, total: 106.09, trackingNumber: "1Z999AA10123456784",
  },
  {
    id: "ORD-2026-00098", date: "2026-06-15T10:12:00Z", status: "delivered",
    items: [
      { productId: "mst-001", name: "Cloud Cream Lightweight", image: pimg("Cream"), price: 48, size: "50ml", quantity: 1 },
      { productId: "msk-004", name: "Lip Treatment Balm", image: pimg("Balm"), price: 18, size: "10g", quantity: 2 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 84, tax: 6.93, shipping: 0, total: 90.93,
  },
  {
    id: "ORD-2026-00055", date: "2026-05-20T09:45:00Z", status: "delivered",
    items: [
      { productId: "ser-002", name: "Retinol Renewal Elixir", image: pimg("Retinol"), price: 68, size: "30ml", quantity: 1 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 68, tax: 5.61, shipping: 0, total: 73.61,
  },
];
