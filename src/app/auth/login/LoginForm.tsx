"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function LoginForm() {
  return (
    <div className="container-page flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-serif text-2xl font-bold text-sage-900">
            <Leaf className="h-7 w-7 text-sage-600" />Aura
          </Link>
          <h1 className="mt-6 font-serif text-heading text-sage-900">Welcome back</h1>
          <p className="mt-2 text-muted">Sign in to your account to continue.</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Email" type="email" defaultValue="mina@example.com" />
          <Input label="Password" type="password" defaultValue="password" />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" className="rounded border-cream-300" /> Remember me</label>
            <Link href="#" className="text-sage-600 hover:text-sage-700 font-medium">Forgot password?</Link>
          </div>
          <Button type="submit" className="w-full" size="lg">Sign In</Button>
        </form>
        <p className="text-center text-sm text-muted">
          Don&apos;t have an account? <Link href="/auth/register" className="font-semibold text-sage-600 hover:text-sage-700">Create one</Link>
        </p>
      </div>
    </div>
  );
}
