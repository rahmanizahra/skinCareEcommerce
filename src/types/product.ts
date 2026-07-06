export interface ProductSize {
  value: string;
  price: number;
  inStock: boolean;
}

export interface ProductIngredient {
  name: string;
  highlight: boolean;
}

export type ProductBadge =
  | "Best Seller"
  | "New"
  | "Limited Edition"
  | "Clean Beauty"
  | "Staff Pick"
  | "Vegan";

export type ProductCategory = "cleansers" | "serums" | "moisturizers" | "masks";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  category: ProductCategory;
  tags: string[];
  rating: number;
  reviewCount: number;
  ingredients: ProductIngredient[];
  howToUse: string;
  sizes: ProductSize[];
  badge: ProductBadge | null;
  inStock: boolean;
  featured: boolean;
  createdAt: string;
}
