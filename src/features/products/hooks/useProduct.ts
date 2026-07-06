"use client";

import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/lib/api";

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProduct(slug),
    enabled: !!slug,
    staleTime: 60_000,
  });
}
