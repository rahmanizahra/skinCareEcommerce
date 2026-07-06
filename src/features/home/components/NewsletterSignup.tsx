"use client";

import { Button } from "@/components/ui/Button";

export function NewsletterSignup() {
  return (
    <section className="bg-sage-800 section-spacing">
      <div className="container-page max-w-2xl text-center">
        <h2 className="font-serif text-display text-cream-100">Join the Ritual</h2>
        <p className="mt-3 text-cream-300">10% off your first order, plus skincare wisdom delivered to your inbox.</p>
        <form className="mt-6 flex gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email address" className="h-12 flex-1 rounded-lg border-0 bg-cream-100 px-4 text-sm text-sage-900 placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-sage-400" />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}
