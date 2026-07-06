"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CartSummary } from "@/features/cart/components/CartSummary";
import { useCartStore } from "@/features/cart/store";
import { formatPrice } from "@/lib/utils";
import type { ShippingFormData } from "@/features/checkout/schemas";

export default function ReviewPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const [shipping, setShipping] = useState<ShippingFormData | null>(null);
  const [payment, setPayment] = useState<{ cardName: string; cardNumber: string; expiry: string } | null>(null);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    const s = sessionStorage.getItem("checkout_shipping");
    const p = sessionStorage.getItem("checkout_payment");
    if (!s || !p || items.length === 0) { router.push("/checkout/shipping"); return; }
    setShipping(JSON.parse(s));
    setPayment(JSON.parse(p));
  }, [items.length, router]);

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      clearCart();
      sessionStorage.removeItem("checkout_shipping");
      sessionStorage.removeItem("checkout_payment");
      router.push("/checkout/confirmation");
    }, 1500);
  };

  if (!shipping || !payment) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <h2 className="font-serif text-heading text-sage-900">Review Your Order</h2>
        <div className="rounded-xl border border-cream-200 bg-white p-5">
          <h3 className="text-sm font-bold text-sage-800">Shipping Address</h3>
          <p className="mt-1 text-sm text-muted">{shipping.firstName} {shipping.lastName}</p>
          <p className="text-sm text-muted">{shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}</p>
          <p className="text-sm text-muted">{shipping.email} · {shipping.phone}</p>
        </div>
        <div className="rounded-xl border border-cream-200 bg-white p-5">
          <h3 className="text-sm font-bold text-sage-800">Payment Method</h3>
          <p className="mt-1 text-sm text-muted">{payment.cardName}</p>
          <p className="text-sm text-muted">{payment.cardNumber} · Exp {payment.expiry}</p>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}`} className="flex items-center gap-4 rounded-lg border border-cream-200 bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1"><p className="text-sm font-semibold text-sage-900">{item.name}</p><p className="text-xs text-muted">{item.size} · Qty: {item.quantity}</p></div>
              <p className="text-sm font-bold text-sage-900">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          <Button variant="ghost" onClick={() => router.back()}>Back to Payment</Button>
          <Button size="lg" onClick={handlePlaceOrder} loading={placing}>Place Order</Button>
        </div>
      </div>
      <aside className="rounded-xl border border-cream-200 bg-white p-6 shadow-card h-fit lg:sticky lg:top-24">
        <h3 className="font-serif text-lg font-bold text-sage-900 mb-4">Order Total</h3>
        <CartSummary />
      </aside>
    </div>
  );
}
