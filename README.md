# Aura — Botanical Skincare E-Commerce

A portfolio-grade e-commerce storefront for a premium skincare brand, built to demonstrate production-quality front-end engineering. Features 16 realistic products, a 3-step checkout wizard, cart with persistence, and a polished botanical design.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)
![Tests](https://img.shields.io/badge/tests-30%20passed-green)

---

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:3000
npm test           # 30 tests
npm run build      # Production build
```

---

## Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js 16 (App Router) | RSC for SEO, file-based routing, image optimization |
| Language | TypeScript (strict) | Type safety across the entire codebase |
| Styling | Tailwind CSS v4 | Custom design tokens, dark mode, utility-first |
| Client State | Zustand + persist | Lightweight, localStorage-backed cart & wishlist |
| Server State | TanStack Query v5 | Demonstrates production data-fetching patterns |
| Forms | React Hook Form + Zod | Performant validation with type-safe schemas |
| Animation | Framer Motion | Tasteful drawer/page transitions |
| Icons | Lucide React | Tree-shakeable, consistent icon set |
| Testing | Vitest + React Testing Library | 30 unit/component tests |
| Quality | ESLint + Prettier | Consistent code style |

---

## Architecture

```
src/
├── app/                          # Next.js App Router — 13 routes
│   ├── layout.tsx                # Root: Navbar, Footer, CartDrawer, Providers
│   ├── page.tsx                  # Landing — hero, featured, categories, testimonials
│   ├── products/
│   │   ├── page.tsx              # Listing — search, filters, sort, grid
│   │   └── [id]/page.tsx         # Detail — gallery, variants, reviews, related
│   ├── checkout/
│   │   ├── layout.tsx            # Stepper wrapper
│   │   ├── shipping/page.tsx     # Zod-validated shipping form
│   │   ├── payment/page.tsx      # Zod-validated payment form
│   │   ├── review/page.tsx       # Order review + place order
│   │   └── confirmation/page.tsx # Success state
│   ├── wishlist/page.tsx         # Persisted favorites
│   ├── account/
│   │   ├── page.tsx              # Profile, addresses
│   │   └── orders/page.tsx       # Order history with status badges
│   ├── auth/
│   │   ├── login/page.tsx        # Mock sign-in
│   │   └── register/page.tsx     # Mock registration
│   └── not-found.tsx             # Branded 404
│
├── components/ui/                # Shared primitives (4)
│   ├── Button.tsx                # 5 variants, 4 sizes, loading state
│   ├── Input.tsx                 # Label, error, focus ring, accessibility
│   ├── Badge.tsx                 # Product badges with variant styles
│   └── Skeleton.tsx              # Loading placeholders
│
├── features/                     # Feature-based domain logic
│   ├── cart/
│   │   ├── store.ts              # Zustand — add, remove, updateQty, persist
│   │   └── components/           # CartDrawer, CartItem, CartSummary, CartButton
│   ├── wishlist/
│   │   ├── store.ts              # Zustand — toggle, isWishlisted, persist
│   │   └── components/           # WishlistButton
│   ├── products/
│   │   ├── hooks/                # useProducts, useProduct, useProductFilters
│   │   └── components/           # ProductCard, ProductGrid, FilterBar, SearchInput
│   ├── checkout/
│   │   ├── schemas.ts            # Zod schemas — shipping + payment
│   │   └── components/           # CheckoutStepper
│   ├── home/components/          # NewsletterSignup
│   └── layout/components/        # Navbar, Footer
│
├── lib/
│   ├── utils.ts                  # cn, formatPrice, calculateCartSummary
│   ├── api/                      # Mock async functions (simulated delay)
│   │   ├── products.ts           # getProducts, getProduct, getFeaturedProducts
│   │   ├── categories.ts         # getCategories
│   │   └── reviews.ts            # getReviews
│   └── data/                     # Static mock data
│       ├── products.ts           # 16 products × 4 categories
│       ├── categories.ts         # 4 category definitions
│       ├── reviews.ts            # 18 customer reviews
│       ├── testimonials.ts       # 5 community testimonials
│       └── orders.ts             # 3 mock orders
│
├── hooks/                        # useDebounce, useMediaQuery
└── types/                        # Product, CartItem, User, Order, Review
```

**Key architectural decisions:**

- **RSC-first:** Product pages render server-side for SEO. Interactive pieces (cart, wishlist, forms) are `"use client"` components that hydrate with Zustand state.
- **Mock API layer:** All data functions are async with simulated network delay (200-400ms), consumed via TanStack Query — demonstrating real-world data-fetching patterns without a backend.
- **Feature-based organization:** Each domain (cart, products, checkout) owns its store, components, and hooks — not scattered across technical layers.
- **No over-engineering:** With static mock data, no React Query cache invalidation, no server actions, no database. The complexity matches the problem.

---

## Features

### Product Experience
- **16 realistic skincare products** across Cleansers, Serums, Moisturizers, Masks & Extras
- Rich product data: ingredients (with active highlights), how-to-use instructions, size variants with per-size pricing
- Product badges (Best Seller, New, Limited Edition, Clean Beauty, Staff Pick, Vegan)

### Browsing & Discovery
- **Search** with debounced input (300ms)
- **Category filter pills** — All, Cleansers, Serums, Moisturizers, Masks
- **Sort** — Featured, Price (asc/desc), Top Rated, Newest, Name A–Z
- **Responsive grid** — 4-col desktop, 2-col tablet, 1-col mobile
- Skeleton loading states during data fetch

### Product Detail
- **Image gallery** with thumbnail strip
- **Size variant selector** with per-size pricing
- **Quantity selector** before add-to-cart
- **Highlighted ingredients** list
- **Customer reviews** with verified badges and star ratings
- **Related products** from the same category

### Cart & Wishlist
- **Slide-in cart drawer** with Framer Motion spring animation
- Quantity stepper, remove item, line totals
- **Cart summary:** subtotal, shipping (free over $75), tax (8.25%), total
- **Empty state** with "Browse Products" CTA
- **localStorage persistence** via Zustand `persist` middleware
- **Wishlist** with heart toggle, persistence, and dedicated page

### Checkout Flow
- **3-step wizard:** Shipping → Payment → Review → Confirmation
- Progress stepper with completed/current/upcoming states
- **Zod-validated forms** with React Hook Form
- Inline error messages, field-level validation
- Sticky order summary sidebar
- Order confirmation with generated order number

### Account & Auth
- Login/Register pages with polished mock UI
- Account profile with addresses
- Order history with status badges (Processing, Shipped, Delivered)

### UI/UX Polish
- **Soft Botanical design** — sage greens, warm creams, earth tones
- Playfair Display for headings, Inter for body
- Rounded corners (8-24px), subtle shadows, generous whitespace
- Hover states on cards (scale + shadow), buttons (color shift)
- Mobile hamburger menu, responsive layouts
- Branded 404 page
- Empty states throughout

---

## Design System

**Colors — Soft Botanical palette:**

| Token | Hex | Usage |
|---|---|---|
| `cream-50` | `#faf8f5` | Page background |
| `cream-100` | `#f5f3ef` | Card backgrounds |
| `sage-600` | `#5c7a5e` | Primary actions, badges |
| `sage-900` | `#2d3b2d` | Body text |
| `earth-400` | `#e8c9a0` | Star ratings, accents |
| `muted` | `#827258` | Secondary text |

**Typography:**
- **Inter** — Body, UI, buttons, inputs
- **Playfair Display** — Hero headings, section titles, brand moments

**Shadows:**
- `card` — subtle elevation
- `card-hover` — lift on hover
- `elevated` — modals, dropdowns
- `drawer` — side panel

---

## Testing

```bash
npm test              # 30 unit/component tests
```

| Test file | Type | What's covered |
|---|---|---|
| `__tests__/utils.test.ts` | Unit (9) | formatPrice, calculateCartSummary, cn, truncate |
| `__tests__/cart-store.test.ts` | Unit (7) | add, remove, updateQty, clear, toggle, duplicates, sizes |
| `__tests__/wishlist-store.test.ts` | Unit (6) | add, toggle, remove, isWishlisted, no-dupes, clear |
| `__tests__/validation.test.ts` | Unit (8) | Shipping + payment Zod schemas — valid & error cases |

---

## Key Decisions & Tradeoffs

- **No real backend:** All data is static JSON with async wrapper functions. This keeps the project self-contained and runnable with zero setup beyond `npm install`.
- **TanStack Query despite static data:** Demonstrates knowledge of production data-fetching patterns — query keys, stale time, enabled flags.
- **Cart keyed by product + size:** Each size variant is a separate cart entry, reflecting real e-commerce behavior.
- **RSC for SEO, client for interactivity:** Product pages are server-rendered. Cart, wishlist, search, and forms are client components that hydrate with persisted state.
- **Zustand over Context:** Simpler API, no provider wrapping, built-in `persist` middleware for localStorage.
- **No shadcn/ui:** Custom primitives keep the portfolio self-authored and demonstrate component design skills.

---

Portfolio demo. Not affiliated with any real brand.
