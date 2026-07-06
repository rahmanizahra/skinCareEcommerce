"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "../store";
import { formatPrice } from "@/lib/utils";
import type { CartItem as CartItemType } from "@/types";

export function CartItemRow({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex gap-4 rounded-xl border border-cream-200 bg-white p-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h4 className="text-sm font-semibold text-sage-900">{item.name}</h4>
          <p className="text-xs text-muted">{item.size}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-full border border-cream-300">
            <button onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)} className="grid h-8 w-8 place-items-center text-sm hover:bg-cream-100 rounded-full" aria-label="Decrease quantity"><Minus className="h-3 w-3" /></button>
            <span className="min-w-[24px] text-center text-sm font-semibold">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)} className="grid h-8 w-8 place-items-center text-sm hover:bg-cream-100 rounded-full" aria-label="Increase quantity"><Plus className="h-3 w-3" /></button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-sage-900">{formatPrice(item.price * item.quantity)}</span>
            <button onClick={() => removeItem(item.productId, item.size)} className="text-muted hover:text-red-500 transition-colors" aria-label={`Remove ${item.name}`}><Trash2 className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
