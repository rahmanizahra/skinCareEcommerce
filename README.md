# Aura — Botanical Skincare E-Commerce

A portfolio-grade e-commerce storefront for a premium skincare brand. Built to demonstrate production-quality front-end engineering.

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Production build
npm test           # Run 30 unit/component tests
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) with React Server Components |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 with custom design tokens |
| State | Zustand with localStorage persistence |
| Server State | TanStack Query v5 |
| Forms | React Hook Form + Zod |
| Animation | Framer Motion |
| Icons | Lucide React |
| Testing | Vitest + React Testing Library |

## Architecture

```
src/
├── app/                      # Next.js App Router (11 routes)
│   ├── layout.tsx            # Root: Navbar, Footer, CartDrawer, Providers
│   ├── page.tsx              # Landing page
│   ├── products/             # Listing + detail
│   ├── checkout/             # 3-step wizard
│   ├── wishlist/             # Saved products
│   ├── account/              # Profile + Orders
│   ├── auth/                 # Login + Register
│   └── not-found.tsx         # 404
├── components/ui/            # Shared primitives
├── features/                 # Feature-based domain logic
│   ├── cart/                 # store + CartDrawer, CartItem, CartButton
│   ├── wishlist/             # store + WishlistButton
│   ├── products/             # ProductCard, Grid, SearchInput, FilterBar
│   ├── checkout/             # Stepper, Zod schemas
│   ├── auth/                 # LoginForm, RegisterForm
│   ├── account/             
│   ├── home/                 
│   └── layout/               # Navbar, Footer
├── lib/                      # Utils + mock API + 16 products
├── hooks/                    # useDebounce, useMediaQuery
└── types/                    # Product, Cart, User, Order, Review
```

## Features

- **16 skincare products** across Cleansers, Serums, Moisturizers, Masks
- **Product listing** — search, category pills, sort, responsive grid
- **Product detail** — gallery, size variants, quantity, ingredients, reviews, related
- **Cart drawer** — slide-in, quantity stepper, persistent (localStorage)
- **Wishlist** — heart toggle, persistence, dedicated page
- **3-step checkout** — Shipping → Payment → Review with Zod + React Hook Form
- **Auth pages** — Login and Register with polished mock UI
- **Account area** — Profile, addresses, order history
- **Responsive** — Mobile menu, adaptive grids, stacked layouts
- **Skeleton loading**, empty states, 404 page

## Design — Soft Botanical

Sage greens, warm creams, earth tones. Inter + Playfair Display. Inspired by Aesop and Rituals.

## Testing

```bash
npm test              # 30 tests across 4 files
npm run test:e2e      # Playwright E2E (optional)
```

| Test file | Coverage |
|---|---|
| `__tests__/utils.test.ts` | formatPrice, cart totals, cn, truncate |
| `__tests__/cart-store.test.ts` | Add, remove, update, clear, toggle |
| `__tests__/wishlist-store.test.ts` | Add, remove, toggle, isWishlisted |
| `__tests__/validation.test.ts` | Shipping + payment Zod schemas |

## Key Decisions

- **No real backend** — Static mock data with async wrappers. TanStack Query demonstrates server-state patterns.
- **Cart by product + size** — Different sizes are separate cart entries.
- **SSR for SEO** — Product pages render server-side; interactive pieces hydrate client-side.
- **localStorage persistence** — Zustand's `persist` middleware for cart and wishlist.
- **Free shipping over $75**, tax at 8.25%.

---

Portfolio demo. Not affiliated with any real brand.
