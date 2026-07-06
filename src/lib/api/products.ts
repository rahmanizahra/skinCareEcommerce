import { products } from "@/lib/data";
import { delay } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

export interface ProductFilters {
  category?: ProductCategory | "all";
  search?: string;
  sortBy?: "price-asc" | "price-desc" | "rating" | "newest" | "name";
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  await delay(400);
  let filtered = [...products];

  if (filters.category && filters.category !== "all") {
    filtered = filtered.filter((p) => p.category === filters.category);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (filters.minPrice !== undefined) filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  if (filters.maxPrice !== undefined) filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  if (filters.minRating !== undefined) filtered = filtered.filter((p) => p.rating >= filters.minRating!);

  switch (filters.sortBy) {
    case "price-asc": filtered.sort((a, b) => a.price - b.price); break;
    case "price-desc": filtered.sort((a, b) => b.price - a.price); break;
    case "rating": filtered.sort((a, b) => b.rating - a.rating); break;
    case "newest": filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    case "name": filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    default:
      filtered.sort((a, b) => { if (a.featured && !b.featured) return -1; if (!a.featured && b.featured) return 1; return b.rating - a.rating; });
  }
  return filtered;
}

export async function getProduct(slug: string): Promise<Product | null> {
  await delay(200);
  return products.find((p) => p.slug === slug || p.id === slug) ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await delay(200);
  return products.filter((p) => p.featured);
}

export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  await delay(200);
  const product = products.find((p) => p.id === productId);
  if (!product) return [];
  return products.filter((p) => p.id !== productId && p.category === product.category).sort((a, b) => b.rating - a.rating).slice(0, limit);
}
