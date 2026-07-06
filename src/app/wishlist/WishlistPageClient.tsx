"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/features/products/components/ProductCard";
import { useWishlistStore } from "@/features/wishlist/store";
import { products } from "@/lib/data";

export function WishlistPageClient() {
  const wishlistIds = useWishlistStore((s) => s.items);
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="container-page section-spacing">
      <h1 className="font-serif text-display text-sage-900">My Wishlist</h1>
      {wishlistProducts.length === 0 ? (
        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <Heart className="h-16 w-16 text-muted/30" />
          <h2 className="mt-4 text-xl font-semibold text-sage-800">Your wishlist is empty</h2>
          <p className="mt-1 text-muted">Save your favorite products here.</p>
          <Link href="/products" className="mt-6"><Button>Discover Products</Button></Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistProducts.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      )}
    </div>
  );
}
