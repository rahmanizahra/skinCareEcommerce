import Link from "next/link";
import { Leaf } from "lucide-react";

const footerLinks = {
  Shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=cleansers", label: "Cleansers" },
    { href: "/products?category=serums", label: "Serums" },
    { href: "/products?category=moisturizers", label: "Moisturizers" },
    { href: "/products?category=masks", label: "Masks & Extras" },
  ],
  Help: [
    { href: "#", label: "Shipping & Returns" },
    { href: "#", label: "FAQ" },
    { href: "#", label: "Contact Us" },
    { href: "#", label: "Track Order" },
  ],
  Company: [
    { href: "#", label: "Our Story" },
    { href: "#", label: "Sustainability" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Press" },
  ],
  Legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Accessibility" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-sage-900 text-cream-200">
      <div className="container-page py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-serif text-xl font-bold text-cream-50">
              <Leaf className="h-6 w-6 text-sage-400" />
              Aura
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-cream-400">
              Botanical skincare, backed by science. Clean, effective formulations for every skin.
            </p>
          </div>
          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-cream-100">{title}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-cream-400 transition-colors hover:text-cream-100">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-sage-700 pt-8 text-center text-sm text-cream-500">
          &copy; {new Date().getFullYear()} Aura Skincare. All rights reserved. This is a portfolio demo.
        </div>
      </div>
    </footer>
  );
}
