import type { Metadata } from "next";
import { ProductsPageClient } from "./ProductsPageClient";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse our complete collection of botanical skincare — cleansers, serums, moisturizers, and masks.",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
