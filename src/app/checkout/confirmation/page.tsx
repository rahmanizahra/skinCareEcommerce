import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ConfirmationPage() {
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <CheckCircle className="h-16 w-16 text-sage-600" />
      <h1 className="mt-6 font-serif text-display text-sage-900">Order Confirmed!</h1>
      <p className="mt-3 text-muted max-w-md">
        Thank you for your order. Your order number is <strong className="text-sage-900">{orderNumber}</strong>. You&apos;ll receive a confirmation email shortly.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/products"><Button size="lg">Continue Shopping</Button></Link>
        <Link href="/account/orders"><Button variant="outline" size="lg">View Orders</Button></Link>
      </div>
    </div>
  );
}
