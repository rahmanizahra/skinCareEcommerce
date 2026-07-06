"use client";

import { Search, X } from "lucide-react";

export function SearchInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative max-w-sm">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/50" />
      <input
        type="text" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..." className="h-11 w-full rounded-lg border border-cream-300 bg-white pl-10 pr-10 text-sm text-sage-900 placeholder:text-muted/50 transition-colors focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20"
      />
      {value && (
        <button onClick={() => onChange("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-sage-900" aria-label="Clear search">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
