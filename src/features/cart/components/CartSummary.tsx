"use client";

import { useMemo } from "react";
import { useCartStore } from "../store";
import { calculateCartSummary, formatPrice } from "@/lib/utils";

export function CartSummary() {
  const items = useCartStore((s) => s.items);
  const summary = useMemo(() => calculateCartSummary(items), [items]);

  return (
    <div className="space-y-3 text-sm">
      <div className="flex justify-between text-muted">
        <span>Subtotal</span>
        <span>{formatPrice(summary.subtotal)}</span>
      </div>
      <div className="flex justify-between text-muted">
        <span>Shipping</span>
        <span>{summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)}</span>
      </div>
      <div className="flex justify-between text-muted">
        <span>Tax (8.25%)</span>
        <span>{formatPrice(summary.tax)}</span>
      </div>
      <div className="flex justify-between border-t border-cream-200 pt-3 text-base font-bold text-sage-900">
        <span>Total</span>
        <span>{formatPrice(summary.total)}</span>
      </div>
      {summary.subtotal < 75 && summary.subtotal > 0 && (
        <p className="text-xs text-sage-500">
          Add {formatPrice(75 - summary.subtotal)} more for free shipping
        </p>
      )}
    </div>
  );
}
