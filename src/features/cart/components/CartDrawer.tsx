"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ShoppingBag } from "lucide-react";
import { useCartStore } from "../store";
import { CartItemRow } from "./CartItem";
import { CartSummary } from "./CartSummary";
import { Button } from "@/components/ui/Button";
import { AnimatePresence, motion } from "framer-motion";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") closeCart(); };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-sage-900/30 backdrop-blur-sm"
            onClick={closeCart}
          />
          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-drawer"
            role="dialog" aria-modal="true" aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cream-200 px-6 py-4">
              <div>
                <h2 className="font-serif text-xl text-sage-900">Your Cart</h2>
                <p className="text-sm text-muted">{items.reduce((s, i) => s + i.quantity, 0)} items</p>
              </div>
              <button onClick={closeCart} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-cream-200 transition-colors" aria-label="Close cart">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items or Empty */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag className="h-16 w-16 text-muted/30" />
                <div>
                  <h3 className="text-lg font-semibold text-sage-800">Your cart is empty</h3>
                  <p className="mt-1 text-sm text-muted">Discover products you&apos;ll love.</p>
                </div>
                <Link href="/products" onClick={closeCart}>
                  <Button>Browse Products</Button>
                </Link>
              </div>
            ) : (
              <>
                {/* Items list */}
                <div className="flex-1 space-y-3 overflow-auto px-6 py-4">
                  {items.map((item) => (
                    <CartItemRow key={`${item.productId}-${item.size}`} item={item} />
                  ))}
                </div>
                {/* Footer */}
                <div className="border-t border-cream-200 px-6 py-4 space-y-4">
                  <CartSummary />
                  <Link href="/checkout/shipping" onClick={closeCart}>
                    <Button className="w-full" size="lg">Checkout</Button>
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
