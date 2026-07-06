import { cn } from "@/lib/utils";
import type { ProductBadge } from "@/types";

const badgeStyles: Record<ProductBadge | "default", string> = {
  "Best Seller": "bg-sage-600 text-white",
  "New": "bg-earth-400 text-sage-900",
  "Limited Edition": "bg-sage-800 text-cream-100",
  "Clean Beauty": "bg-cream-200 text-sage-800",
  "Staff Pick": "bg-earth-300 text-sage-900",
  "Vegan": "bg-sage-100 text-sage-700",
  "default": "bg-cream-200 text-sage-700",
};

export function Badge({ variant = "default", className, children }: {
  variant?: ProductBadge | "default";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide",
      badgeStyles[variant] || badgeStyles.default, className
    )}>
      {children}
    </span>
  );
}
