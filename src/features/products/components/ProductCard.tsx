"use client";

import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { useCartStore } from "@/features/cart/store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const defaultSize = product.sizes.find((s) => s.inStock);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!defaultSize) return;
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: defaultSize.price,
      size: defaultSize.value,
      quantity: 1,
    });
    openCart();
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-cream-200 bg-white shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={product.badge}>{product.badge}</Badge>
          </div>
        )}
        {/* Discount */}
        {product.compareAtPrice && (
          <div className="absolute top-3 right-3 rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
            -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
          </div>
        )}
        {/* Wishlist */}
        <div className="absolute top-3 right-3" style={product.compareAtPrice ? { marginTop: "2rem" } : undefined}>
          <WishlistButton productId={product.id} />
        </div>
        {/* Quick add — appears on hover */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center p-3 transition-transform duration-200 group-hover:translate-y-0">
          <Button size="sm" onClick={handleAddToCart} disabled={!product.inStock || !defaultSize}>
            <ShoppingBag className="h-4 w-4" />
            {product.inStock ? "Add to Cart" : "Sold Out"}
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-sage-500">{product.category}</p>
        <h3 className="font-serif text-lg leading-snug text-sage-900">{product.name}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{product.tagline}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-sage-900">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-sm text-muted line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-earth-600">
            <Star className="h-3.5 w-3.5 fill-current" />
            {product.rating}
          </div>
        </div>
      </div>
    </Link>
  );
}
