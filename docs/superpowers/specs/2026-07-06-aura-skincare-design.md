# Aura Skincare — E-Commerce Portfolio Design Spec

**Date:** 2026-07-06
**Status:** Approved

## Overview

A portfolio-grade e-commerce storefront for "Aura," a premium skincare brand. Built with Next.js (App Router), TypeScript, and Tailwind CSS. The site showcases strong front-end engineering skills through clean architecture, accessible components, polished design, and real-feeling mock data.

## Tech Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with custom design tokens
- **State:** Zustand with localStorage persistence (cart + wishlist)
- **Animation:** Framer Motion (tasteful, limited to drawers, page transitions, micro-interactions)
- **Validation:** Zod (checkout forms)
- **Testing:** Vitest + @testing-library/react + Playwright
- **Icons:** Lucide React
- **Images:** Unsplash placeholder URLs for product photography

## Design Direction: Soft Botanical

- **Primary palette:** Sage greens (`#5c7a5e`, `#c8d6c0`), warm creams (`#f5f3ef`), earth tones (`#3d4f3c`), warm gold accent (`#e8c9a0`)
- **Typography:** Inter (body/UI) + Playfair Display (hero headings, brand moments)
- **Shape language:** Rounded (12px cards, 8px buttons, 16px modals), organic, airy
- **Vibe:** Aesop meets Rituals — apothecary-meets-spa. Botanical, clean, premium

## Folder Structure

```
E-Commerce/                  # Project root (replaces existing CommerceFlow prototype)
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout (nav, footer, providers)
│   │   ├── page.tsx            # Landing page
│   │   ├── products/
│   │   │   ├── page.tsx        # Product listing with search/filter/sort
│   │   │   └── [id]/page.tsx   # Product detail
│   │   ├── checkout/
│   │   │   ├── layout.tsx      # Checkout stepper wrapper
│   │   │   ├── shipping/page.tsx
│   │   │   ├── payment/page.tsx
│   │   │   └── review/page.tsx
│   │   ├── wishlist/page.tsx
│   │   ├── account/page.tsx
│   │   └── auth/
│   │       ├── login/page.tsx
│   │       └── register/page.tsx
│   ├── components/
│   │   ├── ui/                 # Primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Drawer.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Tabs.tsx
│   │   │   ├── Dropdown.tsx
│   │   │   ├── Breadcrumbs.tsx
│   │   │   └── Pagination.tsx
│   │   ├── product/            # Product composed components
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGallery.tsx
│   │   │   └── ReviewCard.tsx
│   │   ├── cart/               # Cart components
│   │   │   ├── CartDrawer.tsx
│   │   │   ├── CartItem.tsx
│   │   │   └── CartSummary.tsx
│   │   ├── checkout/           # Checkout components
│   │   │   ├── CheckoutStepper.tsx
│   │   │   ├── ShippingForm.tsx
│   │   │   ├── PaymentForm.tsx
│   │   │   └── OrderReview.tsx
│   │   ├── layout/             # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileMenu.tsx
│   │   └── shared/             # Shared composed components
│   │       ├── HeroBanner.tsx
│   │       ├── NewsletterSignup.tsx
│   │       ├── SearchInput.tsx
│   │       ├── FilterBar.tsx
│   │       └── EmptyState.tsx
│   ├── lib/
│   │   ├── store.ts            # Zustand stores (cart + wishlist)
│   │   ├── data/               # Mock data
│   │   │   ├── products.ts     # 16 products, 4 categories
│   │   │   ├── categories.ts
│   │   │   ├── reviews.ts
│   │   │   └── testimonials.ts
│   │   └── utils.ts            # Formatting, validation helpers
│   ├── hooks/                  # Shared hooks
│   │   ├── useDebounce.ts
│   │   ├── useMediaQuery.ts
│   │   └── useLocalStorage.ts
│   └── types/                  # TypeScript types
│       └── index.ts            # Product, CartItem, Order, User, Review
├── tailwind.config.ts
├── tsconfig.json
├── playwright.config.ts
├── vitest.config.ts
└── package.json
```

## Component Architecture

### Layer 1 — Design Tokens (Tailwind config)

Custom color scale extending Tailwind:
- `cream` (50–900): warm neutral backgrounds
- `sage` (50–900): primary brand green
- `earth` (50–900): brown/sand accents
- `primary` = sage-600
- `accent` = earth-400
- Semantic tokens: `surface`, `muted`, `border`, `success`, `error`

Typography: Inter (sans), Playfair Display (serif). Font scale from 12px to 64px.

### Layer 2 — Primitive Components (12)

Button, Input, Badge, Card, Modal, Drawer, Skeleton, Toast, Tabs, Dropdown, Breadcrumbs, Pagination.

Each primitive is a single file, handles all variants via props, supports dark mode, has proper focus/keyboard handling, and is exported from `components/ui/index.ts`.

### Layer 3 — Composed Components (9)

Built from primitives + Tailwind. ProductCard, ProductGallery, CartItem, FilterBar, SearchInput, CheckoutStepper, ReviewCard, HeroBanner, NewsletterSignup.

### Layer 4 — Pages (10 routes)

RootLayout, LandingPage, ProductListing, ProductDetail, CartDrawer, CheckoutPages (3 steps), WishlistPage, AuthPages (2), AccountPage.

## Data Architecture

### Mock Data

- **16 products** across 4 categories: Cleansers, Serums & Treatments, Moisturizers, Masks & Extras
- Each product: id, name, description, price, compareAtPrice, images[], category, tags[], rating, reviewCount, ingredients[], howToUse, size variants (30ml/50ml/100ml), badge (Best Seller, New, Limited, etc.), inStock
- Mock reviews, testimonials, FAQ, user account data
- All imported statically — no API layer needed

### State Management

Two Zustand stores with `persist` middleware (localStorage):

| Store | State | Actions |
|---|---|---|
| `useCartStore` | `items: CartItem[]`, `isOpen: boolean` | addItem, removeItem, updateQty, clearCart, open/close/toggle |
| `useWishlistStore` | `items: string[]` (product IDs) | addItem, removeItem, toggleItem, isWishlisted, clearAll |

Computed values (cart subtotal, item count, tax at 8.25%, filtered products) are derived with `useMemo` in components — never stored in state.

### RSC Pattern

Product pages use React Server Components for initial render (SEO-friendly). Interactive pieces (cart button, wishlist heart, checkout forms, search) are `"use client"` components that hydrate with Zustand state.

No React Query needed — static mock data has no loading/error/refetch states that would justify it.

## Responsive Strategy

Three breakpoints:
- **Desktop** (≥1024px): 4-column product grid, side-by-side layouts, cart drawer 430px
- **Tablet** (768–1023px): 2-column grid, stacked layouts, full-width drawer
- **Mobile** (<768px): 1-column grid, hidden nav links (hamburger menu), collapsed filters, full-width drawer

## Accessibility

- Semantic HTML throughout (nav, main, article, section, aside)
- All interactive elements keyboard-accessible
- Focus trap in modals and drawers
- ARIA labels on icon-only buttons
- `prefers-reduced-motion` respected for animations
- Color contrast meets WCAG AA (4.5:1)
- Screen-reader-friendly cart updates via `aria-live` regions

## Dark Mode

Implemented via Tailwind's `dark:` variant. Theme toggle in navbar persists preference to localStorage. All design tokens have dark-mode counterparts.

## Animation Strategy

- **Framer Motion** for: cart drawer slide-in, modal enter/exit, page transitions (optional), toast notifications, checkout step transitions
- **CSS transitions** for: hover states, button press, skeleton pulse, focus rings
- **No animation** when `prefers-reduced-motion: reduce` is set
- Animations kept under 200ms — tasteful, not distracting

## Testing Plan (Balanced Coverage)

| File | Type | Coverage |
|---|---|---|
| `__tests__/cart-store.test.ts` | Vitest | Add, remove, update qty, clear, derived totals, persistence |
| `__tests__/wishlist-store.test.ts` | Vitest | Add, remove, toggle, isWishlisted |
| `__tests__/validation.test.ts` | Vitest | Checkout Zod schemas — email, required fields |
| `__tests__/product-filters.test.ts` | Vitest | Category, price range, rating, search matching |
| `__tests__/product-card.test.tsx` | Vitest + RTL | Render, add-to-cart click, wishlist toggle, a11y |
| `e2e/checkout-flow.spec.ts` | Playwright | Browse → add → cart → checkout 3 steps → confirm |
| `e2e/search-filter.spec.ts` | Playwright | Search, category filter, sort, verify results |

## Product Domain & Copy

Brand: **Aura** — "Botanical skincare, backed by science."
Tagline: "Skin that breathes."

Categories:
1. **Cleansers** (4 products): Gentle Milk Cleanser, Purifying Gel Wash, Oil-to-Foam Balm, Micellar Essence
2. **Serums & Treatments** (4): Vitamin C Brightening Serum, Retinol Renewal Elixir, Hyaluronic Hydration Boost, Niacinamide Clarity Drops
3. **Moisturizers** (4): Cloud Cream Lightweight, Barrier Repair Rich Cream, Overnight Renewal Mask, SPF 50 Daily Shield
4. **Masks & Extras** (4): Detox Clay Mask, Sheet Mask Set (5-pack), Rosehip Face Oil, Lip Treatment Balm

## Implementation Phases

1. **Scaffold & tokens** — Next.js project, Tailwind config with custom colors/fonts, folder structure, types
2. **Primitive components** — All 12 UI primitives with variants, dark mode, keyboard support
3. **Mock data** — 16 products, reviews, testimonials, categories
4. **Zustand stores** — Cart + wishlist with persistence
5. **Layout shell** — Navbar, footer, mobile menu, cart drawer, toast provider
6. **Landing page** — Hero, featured products, categories, testimonials, newsletter, trust bar
7. **Product listing** — Grid, filters, search, sort, pagination
8. **Product detail** — Gallery, variants, add-to-cart, reviews, related products
9. **Wishlist + account** — Wishlist page, account page with orders, auth screens
10. **Checkout flow** — 3-step wizard with Zod validation
11. **Polish** — Animations, skeleton loaders, empty/error states, dark mode polish
12. **Tests** — Vitest unit/component tests + Playwright E2E
