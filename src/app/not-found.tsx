import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center justify-center py-32 text-center">
      <Leaf className="h-16 w-16 text-muted/30" />
      <h1 className="mt-6 font-serif text-display-lg text-sage-900">404</h1>
      <p className="mt-3 text-xl font-semibold text-sage-800">Page Not Found</p>
      <p className="mt-2 max-w-md text-muted">The page you&apos;re looking for has moved or doesn&apos;t exist. Like a delicate petal, it may have drifted away.</p>
      <div className="mt-8 flex gap-4">
        <Link href="/"><Button>Back to Home</Button></Link>
        <Link href="/products"><Button variant="outline">Shop All</Button></Link>
      </div>
    </div>
  );
}
