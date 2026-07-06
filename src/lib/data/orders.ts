import type { Order } from "@/types";

export const mockOrders: Order[] = [
  {
    id: "ORD-2026-00142", date: "2026-07-02T14:30:00Z", status: "delivered",
    items: [
      { productId: "cln-001", name: "Gentle Milk Cleanser", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80", price: 36, size: "200ml", quantity: 1 },
      { productId: "ser-001", name: "Vitamin C Brightening Serum", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80", price: 62, size: "30ml", quantity: 1 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 98, tax: 8.09, shipping: 0, total: 106.09, trackingNumber: "1Z999AA10123456784",
  },
  {
    id: "ORD-2026-00098", date: "2026-06-15T10:12:00Z", status: "delivered",
    items: [
      { productId: "mst-001", name: "Cloud Cream Lightweight", image: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=200&q=80", price: 48, size: "50ml", quantity: 1 },
      { productId: "msk-004", name: "Lip Treatment Balm", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80", price: 18, size: "10g", quantity: 2 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 84, tax: 6.93, shipping: 0, total: 90.93,
  },
  {
    id: "ORD-2026-00055", date: "2026-05-20T09:45:00Z", status: "delivered",
    items: [
      { productId: "ser-002", name: "Retinol Renewal Elixir", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=200&q=80", price: 68, size: "30ml", quantity: 1 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 68, tax: 5.61, shipping: 0, total: 73.61,
  },
];
