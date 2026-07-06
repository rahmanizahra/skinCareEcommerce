"use client";

import type { ProductCategory } from "@/types";
import type { ProductFilters } from "@/lib/api";

interface FilterBarProps {
  category: ProductCategory | "all"; onCategoryChange: (c: ProductCategory | "all") => void;
  sortBy: ProductFilters["sortBy"]; onSortChange: (s: ProductFilters["sortBy"]) => void;
  onReset: () => void;
}

const categories: Array<{ id: ProductCategory | "all"; label: string }> = [
  { id: "all", label: "All" }, { id: "cleansers", label: "Cleansers" },
  { id: "serums", label: "Serums" }, { id: "moisturizers", label: "Moisturizers" },
  { id: "masks", label: "Masks" },
];

const sorts: Array<{ value: ProductFilters["sortBy"]; label: string }> = [
  { value: undefined, label: "Featured" }, { value: "price-asc", label: "Price: Low–High" },
  { value: "price-desc", label: "Price: High–Low" }, { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" }, { value: "name", label: "Name A–Z" },
];

export function FilterBar({ category, onCategoryChange, sortBy, onSortChange, onReset }: FilterBarProps) {
  const hasFilters = category !== "all" || sortBy !== undefined;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Category pills */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <button key={c.id} onClick={() => onCategoryChange(c.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              category === c.id ? "bg-sage-600 text-white shadow-sm" : "bg-cream-100 text-sage-700 hover:bg-cream-200"
            }`}>
            {c.label}
          </button>
        ))}
      </div>
      {/* Sort */}
      <select value={sortBy || ""} onChange={(e) => onSortChange(e.target.value as ProductFilters["sortBy"] || undefined)}
        className="h-9 rounded-lg border border-cream-300 bg-white px-3 text-xs font-medium text-sage-700 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20">
        {sorts.map((s) => (<option key={s.label} value={s.value || ""}>{s.label}</option>))}
      </select>
      {/* Reset */}
      {hasFilters && (
        <button onClick={onReset} className="text-xs font-medium text-sage-600 hover:text-sage-800 underline">Clear all</button>
      )}
    </div>
  );
}
