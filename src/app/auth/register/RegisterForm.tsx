"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function RegisterForm() {
  return (
    <div className="container-page flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-serif text-2xl font-bold text-sage-900">
            <Leaf className="h-7 w-7 text-sage-600" />Aura
          </Link>
          <h1 className="mt-6 font-serif text-heading text-sage-900">Create your account</h1>
          <p className="mt-2 text-muted">Begin your skincare journey with Aura.</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <Input label="First Name" />
            <Input label="Last Name" />
          </div>
          <Input label="Email" type="email" />
          <Input label="Password" type="password" />
          <Input label="Confirm Password" type="password" />
          <label className="flex items-start gap-2 text-sm text-muted">
            <input type="checkbox" className="mt-0.5 rounded border-cream-300" /> I agree to the Terms of Service and Privacy Policy
          </label>
          <Button type="submit" className="w-full" size="lg">Create Account</Button>
        </form>
        <p className="text-center text-sm text-muted">
          Already have an account? <Link href="/auth/login" className="font-semibold text-sage-600 hover:text-sage-700">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
