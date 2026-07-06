"use client";

import { useState, useMemo } from "react";
import { useDebounce } from "@/hooks";
import type { ProductCategory } from "@/types";
import type { ProductFilters } from "@/lib/api";

export function useProductFilters() {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<ProductFilters["sortBy"]>(undefined);
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [minRating, setMinRating] = useState<number | undefined>(undefined);
  const debouncedSearch = useDebounce(search, 300);

  const filters = useMemo<ProductFilters>(
    () => ({ category, search: debouncedSearch || undefined, sortBy, minPrice, maxPrice, minRating }),
    [category, debouncedSearch, sortBy, minPrice, maxPrice, minRating]
  );

  return {
    filters, category, setCategory, search, setSearch, sortBy, setSortBy,
    minPrice, setMinPrice, maxPrice, setMaxPrice, minRating, setMinRating,
    resetFilters: () => {
      setCategory("all"); setSearch(""); setSortBy(undefined);
      setMinPrice(undefined); setMaxPrice(undefined); setMinRating(undefined);
    },
  };
}
