"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "../store";

export function WishlistButton({ productId, className }: { productId: string; className?: string }) {
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(productId));
  const toggleItem = useWishlistStore((s) => s.toggleItem);

  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleItem(productId); }}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm transition-all hover:scale-110",
        isWishlisted && "text-red-500", className
      )}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart className={cn("h-4 w-4 transition-colors", isWishlisted && "fill-current")} />
    </button>
  );
}
