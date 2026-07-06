import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Truck, Sprout, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/features/products/components/ProductCard";
import { NewsletterSignup } from "@/features/home/components/NewsletterSignup";
import { getFeaturedProducts } from "@/lib/api";
import { testimonials } from "@/lib/data";

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-cream-100 to-sage-50">
        <div className="container-page grid items-center gap-12 py-24 lg:grid-cols-2 lg:py-32">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-600">Skin that breathes</p>
            <h1 className="mt-4 font-serif text-display-lg text-sage-900">
              Botanical Skincare, <span className="text-sage-600">Backed by Science</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Clean, effective formulations that honor both nature and research. Every product crafted with intention and clinically-proven ingredients.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products"><Button size="lg">Shop All Products</Button></Link>
              <Link href="/products?category=serums"><Button variant="outline" size="lg">Best Sellers</Button></Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-earth-400 text-earth-400" /> 10,000+ Reviews</span>
              <span className="flex items-center gap-1.5"><Sprout className="h-4 w-4 text-sage-500" /> 98% Naturally Derived</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-sage-500" /> Cruelty-Free</span>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-cream-200 shadow-elevated">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80" alt="Aura skincare products" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-white p-4 shadow-elevated">
              <p className="text-2xl font-bold text-sage-900">16</p>
              <p className="text-xs text-muted">Botanical Products</p>
            </div>
            <div className="absolute -top-6 -right-6 rounded-xl bg-sage-600 p-4 text-white shadow-elevated">
              <p className="text-2xl font-bold">4.8</p>
              <p className="text-xs text-cream-200">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-cream-200 bg-white">
        <div className="container-page flex flex-wrap items-center justify-center gap-8 py-6 text-sm font-medium text-sage-700">
          <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Free Shipping Over $75</span>
          <span className="hidden sm:block text-cream-300">|</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> 30-Day Returns</span>
          <span className="hidden sm:block text-cream-300">|</span>
          <span className="flex items-center gap-2"><Sprout className="h-4 w-4" /> Cruelty-Free</span>
          <span className="hidden sm:block text-cream-300">|</span>
          <span className="flex items-center gap-2"><Leaf className="h-4 w-4" /> Botanical Ingredients</span>
        </div>
      </section>

      {/* Featured */}
      <section className="container-page section-spacing">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-600">The Essentials</p>
            <h2 className="mt-2 font-serif text-display text-sage-900">Featured Products</h2>
          </div>
          <Link href="/products" className="hidden items-center gap-1 text-sm font-semibold text-sage-600 hover:text-sage-700 sm:flex">View All <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.slice(0, 8).map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white section-spacing">
        <div className="container-page">
          <h2 className="font-serif text-display text-sage-900 text-center">Shop by Category</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/products?category=cleansers", label: "Cleansers", desc: "Where your ritual begins", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80" },
              { href: "/products?category=serums", label: "Serums & Treatments", desc: "Potent active formulas", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80" },
              { href: "/products?category=moisturizers", label: "Moisturizers", desc: "Find your perfect hydration", img: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=600&q=80" },
              { href: "/products?category=masks", label: "Masks & Extras", desc: "Elevate your ritual", img: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&q=80" },
            ].map((cat) => (
              <Link key={cat.label} href={cat.href} className="group relative overflow-hidden rounded-xl aspect-[3/4] bg-cream-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cat.img} alt={cat.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="font-serif text-xl font-bold">{cat.label}</h3>
                  <p className="mt-1 text-sm text-cream-200">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page section-spacing">
        <h2 className="font-serif text-display text-sage-900 text-center">What Our Community Says</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <div key={t.id} className="rounded-xl border border-cream-200 bg-white p-6 shadow-card">
              <div className="flex gap-1">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="h-4 w-4 fill-earth-400 text-earth-400" />))}</div>
              <p className="mt-4 text-sm leading-relaxed text-sage-800">&ldquo;{t.body}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatar} alt={t.author} className="h-10 w-10 rounded-full object-cover" />
                <div><p className="text-sm font-semibold text-sage-900">{t.author}</p><p className="text-xs text-muted">{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
