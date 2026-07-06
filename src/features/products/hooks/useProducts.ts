"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api";
import type { ProductFilters } from "@/lib/api";

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => getProducts(filters),
    staleTime: 60_000,
  });
}
