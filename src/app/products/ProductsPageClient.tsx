"use client";

import { useProducts } from "@/features/products/hooks/useProducts";
import { useProductFilters } from "@/features/products/hooks/useProductFilters";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { FilterBar } from "@/features/products/components/FilterBar";
import { SearchInput } from "@/features/products/components/SearchInput";
import { useState } from "react";

export function ProductsPageClient() {
  const { filters, category, setCategory, search, setSearch, sortBy, setSortBy, resetFilters } = useProductFilters();
  const { data: products, isLoading } = useProducts(filters);
  const [page] = useState(1);
  const perPage = 12;
  const paginatedProducts = products?.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="container-page section-spacing">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-600">Curated Collection</p>
      <h1 className="mt-2 font-serif text-display text-sage-900">Shop All</h1>
      <p className="mt-2 text-muted">16 products for your perfect ritual.</p>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput value={search} onChange={setSearch} />
        <FilterBar category={category} onCategoryChange={setCategory} sortBy={sortBy} onSortChange={setSortBy} onReset={resetFilters} />
      </div>
      <div className="mt-10">
        <ProductGrid products={paginatedProducts ?? []} isLoading={isLoading} />
      </div>
    </div>
  );
}
