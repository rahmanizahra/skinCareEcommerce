import type { Metadata } from "next";
import { CheckoutStepper } from "@/features/checkout/components/CheckoutStepper";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page section-spacing">
      <h1 className="font-serif text-display text-sage-900 text-center">Checkout</h1>
      <div className="mt-8"><CheckoutStepper /></div>
      <div className="mt-10 max-w-3xl mx-auto">{children}</div>
    </div>
  );
}
