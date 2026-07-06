"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "../store";
import { useMemo } from "react";

export function CartButton() {
  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  return (
    <button
      onClick={toggleCart}
      className="relative inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-semibold text-sage-800 shadow-sm transition-all hover:shadow-card"
      aria-label={`Cart with ${count} items`}
    >
      <ShoppingBag className="h-4 w-4" />
      <span className="hidden sm:inline">Cart</span>
      {count > 0 && (
        <span className="grid h-6 min-w-[24px] place-items-center rounded-full bg-sage-600 px-1.5 text-xs font-bold text-white animate-slide-up">
          {count}
        </span>
      )}
    </button>
  );
}
