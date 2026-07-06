"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingSchema, type ShippingFormData } from "@/features/checkout/schemas";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CartSummary } from "@/features/cart/components/CartSummary";
import { useCartStore } from "@/features/cart/store";

export default function ShippingPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const { register, handleSubmit, formState: { errors } } = useForm<ShippingFormData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: { firstName: "Mina", lastName: "Rahmani", email: "mina@example.com", phone: "4155550123", address: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US" },
  });

  const onSubmit = (data: ShippingFormData) => {
    sessionStorage.setItem("checkout_shipping", JSON.stringify(data));
    router.push("/checkout/payment");
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-semibold text-sage-800">Your cart is empty</h2>
        <p className="mt-2 text-muted">Add items before checking out.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="font-serif text-heading text-sage-900">Shipping Information</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" error={errors.firstName?.message} {...register("firstName")} />
          <Input label="Last Name" error={errors.lastName?.message} {...register("lastName")} />
        </div>
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} />
        <Input label="Address" error={errors.address?.message} {...register("address")} />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Input label="City" className="sm:col-span-2" error={errors.city?.message} {...register("city")} />
          <Input label="State" error={errors.state?.message} {...register("state")} />
          <Input label="ZIP" error={errors.zip?.message} {...register("zip")} />
        </div>
        <div className="flex justify-end"><Button type="submit" size="lg">Continue to Payment</Button></div>
      </form>
      <aside className="rounded-xl border border-cream-200 bg-white p-6 shadow-card h-fit lg:sticky lg:top-24">
        <h3 className="font-serif text-lg font-bold text-sage-900 mb-4">Order Summary</h3>
        <CartSummary />
      </aside>
    </div>
  );
}
