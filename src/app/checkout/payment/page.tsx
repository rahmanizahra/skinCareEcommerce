"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { paymentSchema, type PaymentFormData } from "@/features/checkout/schemas";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CartSummary } from "@/features/cart/components/CartSummary";
import { useCartStore } from "@/features/cart/store";

export default function PaymentPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const { register, handleSubmit, formState: { errors } } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
  });

  const onSubmit = (data: PaymentFormData) => {
    sessionStorage.setItem("checkout_payment", JSON.stringify({ ...data, cardNumber: `•••• ${data.cardNumber.slice(-4)}` }));
    router.push("/checkout/review");
  };

  if (items.length === 0) {
    router.push("/checkout/shipping");
    return null;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="font-serif text-heading text-sage-900">Payment Details</h2>
        <Input label="Card Number" placeholder="1234567890123456" maxLength={16} error={errors.cardNumber?.message} {...register("cardNumber")} />
        <Input label="Name on Card" error={errors.cardName?.message} {...register("cardName")} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Expiry (MM/YY)" placeholder="12/28" maxLength={5} error={errors.expiry?.message} {...register("expiry")} />
          <Input label="CVV" placeholder="123" maxLength={4} error={errors.cvv?.message} {...register("cvv")} />
        </div>
        <div className="flex justify-between">
          <Button type="button" variant="ghost" onClick={() => router.back()}>Back to Shipping</Button>
          <Button type="submit" size="lg">Review Order</Button>
        </div>
      </form>
      <aside className="rounded-xl border border-cream-200 bg-white p-6 shadow-card h-fit lg:sticky lg:top-24">
        <h3 className="font-serif text-lg font-bold text-sage-900 mb-4">Order Summary</h3>
        <CartSummary />
      </aside>
    </div>
  );
}
