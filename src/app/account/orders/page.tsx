import type { Metadata } from "next";
import Link from "next/link";
import { Package, ChevronRight } from "lucide-react";
import { mockOrders } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Order History" };

const statusColors: Record<string, string> = {
  delivered: "bg-sage-100 text-sage-700",
  shipped: "bg-earth-100 text-earth-700",
  processing: "bg-cream-200 text-sage-800",
  cancelled: "bg-red-100 text-red-700",
};

export default function OrdersPage() {
  return (
    <div className="container-page section-spacing">
      <Link href="/account" className="text-sm text-muted hover:text-sage-700 mb-4 inline-flex items-center gap-1">
        ← Back to Account
      </Link>
      <h1 className="font-serif text-display text-sage-900">Order History</h1>
      <div className="mt-10 space-y-6">
        {mockOrders.map((order) => (
          <div key={order.id} className="rounded-xl border border-cream-200 bg-white shadow-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 border-b border-cream-100">
              <div>
                <p className="text-sm font-bold text-sage-900">{order.id}</p>
                <p className="text-xs text-muted">{new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`rounded-full px-3 py-0.5 text-xs font-bold capitalize ${statusColors[order.status]}`}>{order.status}</span>
                <span className="text-sm font-bold text-sage-900">{formatPrice(order.total)}</span>
              </div>
            </div>
            <div className="p-5">
              <div className="space-y-3">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                    <div className="flex-1"><p className="text-sm font-medium text-sage-900">{item.name}</p><p className="text-xs text-muted">{item.size} · Qty: {item.quantity}</p></div>
                    <p className="text-sm font-semibold text-sage-900">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              {order.trackingNumber && (
                <p className="mt-4 text-xs text-sage-600">Tracking: {order.trackingNumber}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
