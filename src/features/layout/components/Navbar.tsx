"use client";

import Link from "next/link";
import { Leaf, Menu, X, Heart, User } from "lucide-react";
import { CartButton } from "@/features/cart/components/CartButton";
import { useState } from "react";

const links = [
  { href: "/products", label: "Shop" },
  { href: "/products?category=serums", label: "Serums" },
  { href: "/products?category=moisturizers", label: "Moisturizers" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-cream-200/80 bg-cream-50/85 backdrop-blur-xl">
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Primary">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 font-serif text-xl font-bold text-sage-900">
          <Leaf className="h-6 w-6 text-sage-600" />
          Aura
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-sage-700 transition-colors hover:text-sage-900">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href="/wishlist" className="grid h-9 w-9 place-items-center rounded-lg text-sage-700 hover:bg-cream-200 transition-colors" aria-label="Wishlist">
            <Heart className="h-4 w-4" />
          </Link>
          <Link href="/account" className="hidden sm:grid h-9 w-9 place-items-center rounded-lg text-sage-700 hover:bg-cream-200 transition-colors" aria-label="Account">
            <User className="h-4 w-4" />
          </Link>
          <CartButton />
          <button onClick={() => setMobileOpen(true)} className="grid h-9 w-9 place-items-center rounded-lg text-sage-700 hover:bg-cream-200 transition-colors md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-cream-50 md:hidden">
          <div className="flex items-center justify-between px-4 h-16 border-b border-cream-200">
            <span className="font-serif text-xl font-bold text-sage-900">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-cream-200" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-2 p-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-lg font-medium text-sage-800 hover:bg-cream-200 transition-colors">
                {l.label}
              </Link>
            ))}
            <hr className="my-2 border-cream-200" />
            <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 rounded-lg px-4 py-3 text-lg font-medium text-sage-800 hover:bg-cream-200">
              <Heart className="h-5 w-5" /> Wishlist
            </Link>
            <Link href="/account" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 rounded-lg px-4 py-3 text-lg font-medium text-sage-800 hover:bg-cream-200">
              <User className="h-5 w-5" /> Account
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
