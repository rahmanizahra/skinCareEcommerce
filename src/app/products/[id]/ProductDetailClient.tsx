"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingBag, Minus, Plus, Heart, Leaf, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { useCartStore } from "@/features/cart/store";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import { reviews as allReviews } from "@/lib/data";
import { products } from "@/lib/data";
import type { Product } from "@/types";

function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-xl bg-cream-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[active]} alt={name} className="h-full w-full object-cover" />
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {images.map((img, i) => (
          <button key={i} onClick={() => setActive(i)}
            className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${i === active ? "border-sage-600" : "border-transparent opacity-60 hover:opacity-100"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt={`${name} ${i + 1}`} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ReviewList({ productId }: { productId: string }) {
  const productReviews = allReviews.filter((r) => r.productId === productId);
  if (!productReviews.length) return null;
  return (
    <div className="mt-12">
      <h3 className="font-serif text-heading text-sage-900">Reviews ({productReviews.length})</h3>
      <div className="mt-6 space-y-4">
        {productReviews.map((r) => (
          <div key={r.id} className="rounded-xl border border-cream-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <div className="flex">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-earth-400 text-earth-400" : "text-cream-300"}`} />))}</div>
              <span className="text-sm font-semibold text-sage-900">{r.title}</span>
              {r.verifiedPurchase && <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-bold text-sage-600">Verified</span>}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
            <div className="mt-3 flex items-center gap-4 text-xs text-muted">
              <span className="font-medium text-sage-700">{r.author}</span>
              <span>{new Date(r.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
              <span>{r.helpfulCount} found helpful</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes.find((s) => s.inStock) || product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAddToCart = () => {
    addItem({
      productId: product.id, name: product.name, image: product.images[0],
      price: selectedSize.price, size: selectedSize.value, quantity,
    });
    openCart();
  };

  return (
    <div className="container-page section-spacing">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-sage-700">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-sage-700">Shop</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-sage-700 capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-sage-700">{product.name}</span>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          {product.badge && <Badge variant={product.badge}>{product.badge}</Badge>}
          <h1 className="mt-3 font-serif text-display text-sage-900">{product.name}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">{product.tagline}</p>

          {/* Rating */}
          <div className="mt-4 flex items-center gap-2">
            <div className="flex">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-earth-400 text-earth-400" : "text-cream-300"}`} />))}</div>
            <span className="text-sm font-semibold text-sage-900">{product.rating}</span>
            <span className="text-sm text-muted">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-sage-900">{formatPrice(selectedSize.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-muted line-through">{formatPrice(product.compareAtPrice)}</span>
                <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-600">Save {getDiscountPercent(selectedSize.price, product.compareAtPrice)}%</span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 text-sm leading-relaxed text-muted">{product.description}</p>

          {/* Size selector */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-sage-800">Size: <span className="text-sage-600">{selectedSize.value}</span></p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s.value} onClick={() => s.inStock && setSelectedSize(s)}
                  disabled={!s.inStock}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                    selectedSize.value === s.value ? "border-sage-600 bg-sage-50 text-sage-900" :
                    s.inStock ? "border-cream-300 text-sage-700 hover:border-sage-400" :
                    "border-cream-200 text-muted/50 line-through cursor-not-allowed"
                  }`}>
                  {s.value} {s.value !== selectedSize.value && <span className="ml-1 text-xs text-muted">{formatPrice(s.price)}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-lg border border-cream-300">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="grid h-11 w-11 place-items-center text-sm hover:bg-cream-100" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
              <span className="min-w-[40px] text-center text-sm font-semibold">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="grid h-11 w-11 place-items-center text-sm hover:bg-cream-100" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
            </div>
            <Button size="lg" onClick={handleAddToCart} disabled={!selectedSize.inStock || !product.inStock}>
              <ShoppingBag className="h-5 w-5" /> Add to Cart
            </Button>
            <WishlistButton productId={product.id} className="h-11 w-11 border border-cream-300 bg-white hover:bg-cream-50" />
          </div>

          {/* Ingredients */}
          <div className="mt-8 rounded-xl border border-cream-200 bg-cream-50/50 p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-sage-800"><Leaf className="h-4 w-4" /> Key Ingredients</h3>
            <ul className="mt-3 space-y-1.5">
              {product.ingredients.map((ing) => (
                <li key={ing.name} className={`text-sm ${ing.highlight ? "font-semibold text-sage-800" : "text-muted"}`}>
                  {ing.name}{ing.highlight && <span className="ml-2 text-[10px] uppercase tracking-wider text-sage-500">Active</span>}
                </li>
              ))}
            </ul>
          </div>

          {/* How to use */}
          <div className="mt-4 rounded-xl border border-cream-200 bg-cream-50/50 p-5">
            <h3 className="text-sm font-semibold text-sage-800">How to Use</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{product.howToUse}</p>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16"><ReviewList productId={product.id} /></section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-display text-sage-900">You May Also Like</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="group relative overflow-hidden rounded-xl border border-cream-200 bg-white shadow-card transition-all hover:shadow-card-hover">
                <div className="aspect-square overflow-hidden bg-cream-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted capitalize">{p.category}</p>
                  <h3 className="mt-1 font-serif text-sm font-semibold text-sage-900">{p.name}</h3>
                  <p className="mt-1 text-sm font-bold text-sage-900">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
