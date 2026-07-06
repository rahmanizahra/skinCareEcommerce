"use client";

import { usePathname } from "next/navigation";
import { Check } from "lucide-react";

const steps = [
  { label: "Shipping", path: "/checkout/shipping" },
  { label: "Payment", path: "/checkout/payment" },
  { label: "Review", path: "/checkout/review" },
];

export function CheckoutStepper() {
  const pathname = usePathname();
  const currentIndex = steps.findIndex((s) => pathname.startsWith(s.path));

  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, i) => {
        const isCompleted = i < currentIndex;
        const isCurrent = i === currentIndex;
        return (
          <div key={step.path} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition-all ${
                isCompleted ? "bg-sage-600 text-white" : isCurrent ? "bg-sage-600 text-white ring-2 ring-sage-200" : "bg-cream-200 text-muted"
              }`}>
                {isCompleted ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`hidden sm:inline text-sm font-semibold ${isCurrent ? "text-sage-900" : isCompleted ? "text-sage-600" : "text-muted"}`}>
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`mx-3 h-0.5 w-8 sm:w-16 rounded-full ${i < currentIndex ? "bg-sage-600" : "bg-cream-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
