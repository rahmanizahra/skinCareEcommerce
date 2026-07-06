# Aura Skincare E-Commerce — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a portfolio-grade skincare e-commerce storefront with Next.js 15, TypeScript, Tailwind CSS, Zustand, TanStack Query, React Hook Form, and Zod — featuring 16 products, a 3-step checkout wizard, cart/wishlist with persistence, and polished UI across 11 routes.

**Architecture:** Next.js 15 App Router with React Server Components for SEO-friendly product pages. Feature-based organization under `src/features/` for domain logic, `src/components/ui/` for shared primitives. Zustand persists cart/wishlist to localStorage. TanStack Query wraps mock API functions to demonstrate server-state patterns. React Hook Form + Zod validates the 3-step checkout. Framer Motion adds tasteful micro-interactions.

**Tech Stack:** Next.js 15, TypeScript strict, Tailwind CSS (custom sage/cream/earth palette), Zustand + persist, TanStack Query v5, React Hook Form, Zod, Framer Motion, Lucide React, Vitest + @testing-library/react, Playwright, ESLint, Prettier, GitHub Actions.

---

## File Structure (Final State)

```
E-Commerce/
├── .github/workflows/ci.yml
├── public/
│   └── images/                    # Placeholder product images (Unsplash URLs in data)
├── src/
│   ├── app/                       # Next.js App Router (routes only)
│   │   ├── layout.tsx             # Root: providers, fonts, metadata
│   │   ├── page.tsx               # Landing
│   │   ├── not-found.tsx          # 404
│   │   ├── products/
│   │   │   ├── page.tsx           # Product listing
│   │   │   └── [id]/page.tsx      # Product detail
│   │   ├── checkout/
│   │   │   ├── layout.tsx         # Stepper + shared layout
│   │   │   ├── shipping/page.tsx
│   │   │   ├── payment/page.tsx
│   │   │   ├── review/page.tsx
│   │   │   └── confirmation/page.tsx
│   │   ├── wishlist/page.tsx
│   │   ├── account/
│   │   │   ├── page.tsx
│   │   │   └── orders/page.tsx
│   │   └── auth/
│   │       ├── login/page.tsx
│   │       └── register/page.tsx
│   ├── components/
│   │   └── ui/                    # Shared primitives (12)
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Badge.tsx
│   │       ├── Card.tsx
│   │       ├── Modal.tsx
│   │       ├── Drawer.tsx
│   │       ├── Skeleton.tsx
│   │       ├── Toast.tsx
│   │       ├── Tabs.tsx
│   │       ├── Dropdown.tsx
│   │       ├── Breadcrumbs.tsx
│   │       └── Pagination.tsx
│   ├── features/
│   │   ├── products/
│   │   │   ├── components/
│   │   │   │   ├── ProductCard.tsx
│   │   │   │   ├── ProductGrid.tsx
│   │   │   │   ├── ProductGallery.tsx
│   │   │   │   ├── ProductInfo.tsx
│   │   │   │   ├── VariantSelector.tsx
│   │   │   │   ├── ReviewCard.tsx
│   │   │   │   ├── ReviewList.tsx
│   │   │   │   ├── RelatedProducts.tsx
│   │   │   │   ├── FilterBar.tsx
│   │   │   │   └── SearchInput.tsx
│   │   │   └── hooks/
│   │   │       ├── useProducts.ts          # TanStack Query wrapper
│   │   │       ├── useProduct.ts
│   │   │       └── useProductFilters.ts
│   │   ├── cart/
│   │   │   ├── components/
│   │   │   │   ├── CartDrawer.tsx
│   │   │   │   ├── CartItem.tsx
│   │   │   │   ├── CartSummary.tsx
│   │   │   │   └── CartButton.tsx
│   │   │   └── store.ts                    # Zustand cart store
│   │   ├── wishlist/
│   │   │   ├── components/
│   │   │   │   ├── WishlistButton.tsx
│   │   │   │   └── WishlistGrid.tsx
│   │   │   └── store.ts                    # Zustand wishlist store
│   │   ├── checkout/
│   │   │   ├── components/
│   │   │   │   ├── CheckoutStepper.tsx
│   │   │   │   ├── ShippingForm.tsx
│   │   │   │   ├── PaymentForm.tsx
│   │   │   │   ├── OrderReview.tsx
│   │   │   │   └── OrderConfirmation.tsx
│   │   │   └── schemas.ts                  # Zod schemas
│   │   ├── auth/
│   │   │   └── components/
│   │   │       ├── LoginForm.tsx
│   │   │       └── RegisterForm.tsx
│   │   ├── account/
│   │   │   └── components/
│   │   │       ├── AccountTabs.tsx
│   │   │       ├── OrderHistory.tsx
│   │   │       └── ProfileForm.tsx
│   │   └── home/
│   │       └── components/
│   │           ├── HeroBanner.tsx
│   │           ├── FeaturedProducts.tsx
│   │           ├── CategoryShowcase.tsx
│   │           ├── TestimonialCarousel.tsx
│   │           ├── NewsletterSignup.tsx
│   │           └── TrustBar.tsx
│   ├── lib/
│   │   ├── data/                  # Mock data (static)
│   │   │   ├── products.ts        # 16 products
│   │   │   ├── categories.ts      # 4 categories
│   │   │   ├── reviews.ts         # 3-6 reviews per product
│   │   │   ├── testimonials.ts    # Landing page testimonials
│   │   │   └── orders.ts          # Mock order history
│   │   ├── api/                   # Mock API functions (async, simulate delay)
│   │   │   ├── products.ts        # getProducts, getProduct, searchProducts
│   │   │   ├── categories.ts      # getCategories
│   │   │   └── reviews.ts         # getReviews
│   │   └── utils.ts               # formatPrice, cn, calculateTax, etc.
│   ├── hooks/                     # Shared hooks
│   │   ├── useDebounce.ts
│   │   ├── useMediaQuery.ts
│   │   └── useLocalStorage.ts
│   └── types/
│       ├── product.ts
│       ├── cart.ts
│       ├── user.ts
│       ├── order.ts
│       └── review.ts
├── __tests__/                     # Test files
│   ├── cart-store.test.ts
│   ├── wishlist-store.test.ts
│   ├── validation.test.ts
│   ├── product-filters.test.ts
│   └── product-card.test.tsx
├── e2e/
│   ├── checkout-flow.spec.ts
│   └── search-filter.spec.ts
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── playwright.config.ts
├── vitest.config.ts
├── .eslintrc.json
├── .prettierrc
└── package.json
```

---

### Task 0: Clean Slate — Remove Existing Prototype & Scaffold Next.js

**Files:**
- Delete: `index.html`, `app.js`, `styles.css`, `CLAUDE.md`
- Create: Next.js project via `create-next-app`

- [ ] **Step 1: Remove existing CommerceFlow files**

```bash
cd /Users/zahrarahmani/Desktop/E-Commerce
rm -f index.html app.js styles.css CLAUDE.md
```

- [ ] **Step 2: Scaffold Next.js 15 with TypeScript and Tailwind**

```bash
cd /Users/zahrarahmani/Desktop/E-Commerce
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --use-npm
```

Answer prompts: Yes to all defaults. This creates `package.json`, `tsconfig.json`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`.

- [ ] **Step 3: Install all dependencies**

```bash
cd /Users/zahrarahmani/Desktop/E-Commerce
npm install zustand @tanstack/react-query react-hook-form @hookform/resolvers zod framer-motion lucide-react clsx tailwind-merge
```

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event @vitejs/plugin-react jsdom @playwright/test prettier eslint-config-prettier
```

- [ ] **Step 4: Verify scaffold runs**

```bash
npm run dev
# Should start on localhost:3000, show default Next.js page
```

- [ ] **Step 5: Commit scaffold**

```bash
git init
git add -A
git commit -m "feat: scaffold Next.js 15 with TypeScript, Tailwind, and all dependencies"
```

---

### Task 1: Design System Setup — Tailwind Config, CSS Tokens, Fonts, & Path Aliases

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `tsconfig.json` (verify path aliases)

- [ ] **Step 1: Configure Tailwind with custom design tokens**

Replace `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#faf8f5",
          100: "#f5f3ef",
          200: "#ebe6dc",
          300: "#d9d0c0",
          400: "#c4b7a0",
          500: "#b0a088",
          600: "#9c8b70",
          700: "#827258",
          800: "#6b5e48",
          900: "#574c3c",
        },
        sage: {
          50: "#f4f7f3",
          100: "#e6ede4",
          200: "#c8d6c0",
          300: "#a9bd9c",
          400: "#8aa878",
          500: "#6e935c",
          600: "#5c7a5e",
          700: "#4a624b",
          800: "#3d4f3c",
          900: "#2d3b2d",
        },
        earth: {
          50: "#fdf8f2",
          100: "#faf0e4",
          200: "#f2dcc0",
          300: "#e8c9a0",
          400: "#dbb080",
          500: "#c99860",
          600: "#b08048",
          700: "#8f6739",
          800: "#73522e",
          900: "#5c4225",
        },
        surface: "#faf8f5",
        muted: "#827258",
        border: "#ebe6dc",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      fontSize: {
        "display-lg": ["4rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        "heading-lg": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        "heading": ["1.75rem", { lineHeight: "1.3", letterSpacing: "-0.02em" }],
        "heading-sm": ["1.25rem", { lineHeight: "1.4", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        "sm": "8px",
        "md": "12px",
        "lg": "16px",
        "xl": "24px",
        "full": "9999px",
      },
      boxShadow: {
        "card": "0 1px 3px rgba(61, 79, 60, 0.06), 0 8px 24px rgba(61, 79, 60, 0.06)",
        "card-hover": "0 2px 6px rgba(61, 79, 60, 0.08), 0 16px 40px rgba(61, 79, 60, 0.10)",
        "elevated": "0 4px 12px rgba(61, 79, 60, 0.08), 0 24px 60px rgba(61, 79, 60, 0.12)",
        "drawer": "-8px 0 40px rgba(61, 79, 60, 0.12)",
      },
      keyframes: {
        "skeleton-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "skeleton-pulse": "skeleton-pulse 1.5s ease-in-out infinite",
        "slide-up": "slide-up 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 2: Replace globals.css with design token CSS**

Replace `src/app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --color-surface: #faf8f5;
    --color-text: #2d3b2d;
    --color-muted: #827258;
    --color-border: #ebe6dc;
    --color-primary: #5c7a5e;
    --color-accent: #e8c9a0;
  }

  .dark {
    --color-surface: #1a1f1a;
    --color-text: #e6ede4;
    --color-muted: #a9bd9c;
    --color-border: #3d4f3c;
    --color-primary: #8aa878;
    --color-accent: #c99860;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-cream-50 text-sage-900 antialiased;
  }

  .dark body {
    @apply bg-sage-900 text-cream-100;
  }

  /* Focus ring — visible, tasteful */
  *:focus-visible {
    @apply outline-2 outline-offset-2 outline-sage-500 rounded-sm;
  }
}

@layer components {
  .container-page {
    @apply mx-auto max-w-7xl px-4 sm:px-6 lg:px-8;
  }

  .section-spacing {
    @apply py-16 md:py-24;
  }
}
```

- [ ] **Step 3: Set up fonts in root layout**

Read the existing `src/app/layout.tsx` created by the scaffold, then replace with:

```tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aura — Botanical Skincare, Backed by Science",
    template: "%s | Aura Skincare",
  },
  description:
    "Premium botanical skincare formulated with scientifically-proven ingredients. Clean, effective, cruelty-free.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Verify path aliases work**

Check `tsconfig.json` includes:
```json
"paths": {
  "@/*": ["./src/*"]
}
```

This is set by create-next-app with `--import-alias "@/*"`.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: design system setup — Tailwind tokens, fonts, globals, path aliases"
```

---

### Task 2: Type Definitions

**Files:**
- Create: `src/types/product.ts`
- Create: `src/types/cart.ts`
- Create: `src/types/user.ts`
- Create: `src/types/order.ts`
- Create: `src/types/review.ts`
- Create: `src/types/index.ts`

- [ ] **Step 1: Create product types**

```typescript
// src/types/product.ts
export interface ProductSize {
  value: string;   // e.g. "30ml", "50ml", "100ml"
  price: number;
  inStock: boolean;
}

export interface ProductIngredient {
  name: string;
  highlight: boolean; // key active ingredient
}

export type ProductBadge =
  | "Best Seller"
  | "New"
  | "Limited Edition"
  | "Clean Beauty"
  | "Staff Pick"
  | "Vegan";

export type ProductCategory =
  | "cleansers"
  | "serums"
  | "moisturizers"
  | "masks";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];          // Unsplash URLs
  category: ProductCategory;
  tags: string[];
  rating: number;            // 1-5
  reviewCount: number;
  ingredients: ProductIngredient[];
  howToUse: string;
  sizes: ProductSize[];
  badge: ProductBadge | null;
  inStock: boolean;
  featured: boolean;
  createdAt: string;         // ISO date
}
```

- [ ] **Step 2: Create cart types**

```typescript
// src/types/cart.ts
export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: string;
  quantity: number;
}

export interface CartSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  itemCount: number;
}
```

- [ ] **Step 3: Create remaining types**

```typescript
// src/types/user.ts
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  addresses: Address[];
  orders: string[]; // order IDs
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}
```

```typescript
// src/types/order.ts
export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: Array<{
    productId: string;
    name: string;
    image: string;
    price: number;
    size: string;
    quantity: number;
  }>;
  shippingAddress: import("./user").Address;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  trackingNumber?: string;
}
```

```typescript
// src/types/review.ts
export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  createdAt: string;
}
```

```typescript
// src/types/index.ts
export * from "./product";
export * from "./cart";
export * from "./user";
export * from "./order";
export * from "./review";
```

- [ ] **Step 4: Commit**

```bash
git add src/types/
git commit -m "feat: add TypeScript type definitions for product, cart, user, order, review"
```

---

### Task 3: Mock Data — 16 Products, Categories, Reviews, Testimonials, Orders

**Files:**
- Create: `src/lib/data/products.ts`
- Create: `src/lib/data/categories.ts`
- Create: `src/lib/data/reviews.ts`
- Create: `src/lib/data/testimonials.ts`
- Create: `src/lib/data/orders.ts`
- Create: `src/lib/data/index.ts`

- [ ] **Step 1: Create product mock data (16 products, 4 per category)**

```typescript
// src/lib/data/products.ts
import type { Product } from "@/types";

export const products: Product[] = [
  // ── CLEANSERS (4) ──
  {
    id: "cln-001",
    slug: "gentle-milk-cleanser",
    name: "Gentle Milk Cleanser",
    tagline: "A creamy, non-stripping cleanse for sensitive skin.",
    description: "Our Gentle Milk Cleanser melts away impurities, makeup, and SPF without disrupting your skin's natural barrier. Infused with oat lipid complex and chamomile extract, it leaves skin soft, soothed, and perfectly prepared for the next step in your ritual.",
    price: 36,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
    ],
    category: "cleansers",
    tags: ["sensitive-skin", "dry-skin", "cream-cleanser"],
    rating: 4.8,
    reviewCount: 124,
    ingredients: [
      { name: "Oat Lipid Complex", highlight: true },
      { name: "Chamomile Extract", highlight: true },
      { name: "Glycerin", highlight: false },
      { name: "Jojoba Oil", highlight: false },
      { name: "Vitamin E", highlight: false },
    ],
    howToUse: "Massage 1-2 pumps onto dry skin. Add water to emulsify, then rinse thoroughly. Use morning and evening.",
    sizes: [
      { value: "100ml", price: 36, inStock: true },
      { value: "200ml", price: 58, inStock: true },
    ],
    badge: "Best Seller",
    inStock: true,
    featured: true,
    createdAt: "2026-01-15T00:00:00Z",
  },
  {
    id: "cln-002",
    slug: "purifying-gel-wash",
    name: "Purifying Gel Wash",
    tagline: "Deep clean without the tight, stripped feeling.",
    description: "A lightweight gel cleanser that transforms into a rich foam to remove excess oil, pollution, and impurities. Willow bark extract gently exfoliates while aloe vera and green tea calm and hydrate — never leaving skin feeling tight or dry.",
    price: 34,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
      "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=800&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
    ],
    category: "cleansers",
    tags: ["oily-skin", "combination-skin", "gel-cleanser"],
    rating: 4.6,
    reviewCount: 98,
    ingredients: [
      { name: "Willow Bark Extract", highlight: true },
      { name: "Aloe Vera", highlight: true },
      { name: "Green Tea Extract", highlight: false },
      { name: "Panthenol", highlight: false },
    ],
    howToUse: "Lather a small amount between damp palms. Massage over face for 60 seconds. Rinse. Use AM and PM.",
    sizes: [
      { value: "100ml", price: 34, inStock: true },
      { value: "200ml", price: 54, inStock: true },
    ],
    badge: "Clean Beauty",
    inStock: true,
    featured: false,
    createdAt: "2026-01-20T00:00:00Z",
  },
  {
    id: "cln-003",
    slug: "oil-to-foam-balm",
    name: "Oil-to-Foam Balm",
    tagline: "The double-cleanse in one luxurious step.",
    description: "This transformative balm begins as a silky oil to dissolve stubborn makeup and SPF, then emulsifies into a gentle foam to wash everything away. Enriched with squalane and raspberry seed oil for antioxidant protection during your cleanse.",
    price: 42,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
    ],
    category: "cleansers",
    tags: ["all-skin-types", "makeup-remover", "balm-cleanser"],
    rating: 4.9,
    reviewCount: 67,
    ingredients: [
      { name: "Squalane", highlight: true },
      { name: "Raspberry Seed Oil", highlight: true },
      { name: "Moringa Extract", highlight: false },
      { name: "Vitamin C", highlight: false },
    ],
    howToUse: "Scoop a dime-sized amount. Massage onto dry skin for 60 seconds. Add water to emulsify, then rinse.",
    sizes: [
      { value: "90ml", price: 42, inStock: true },
      { value: "150ml", price: 64, inStock: false },
    ],
    badge: "Limited Edition",
    inStock: true,
    featured: true,
    createdAt: "2026-02-01T00:00:00Z",
  },
  {
    id: "cln-004",
    slug: "micellar-essence",
    name: "Micellar Essence",
    tagline: "No-rinse micellar water with hydrating essence.",
    description: "A hybrid micellar water and hydrating essence that removes impurities without water. Perfect for mornings, post-workout, or travel. Rose water and hyaluronic acid cleanse while delivering a burst of lightweight hydration.",
    price: 28,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    ],
    category: "cleansers",
    tags: ["all-skin-types", "travel", "no-rinse"],
    rating: 4.5,
    reviewCount: 45,
    ingredients: [
      { name: "Rose Water", highlight: true },
      { name: "Hyaluronic Acid", highlight: true },
      { name: "Cucumber Extract", highlight: false },
      { name: "Panthenol", highlight: false },
    ],
    howToUse: "Saturate a cotton pad. Sweep gently over face and eyes. No need to rinse. Follow with serum or moisturizer.",
    sizes: [
      { value: "200ml", price: 28, inStock: true },
      { value: "400ml", price: 42, inStock: true },
    ],
    badge: null,
    inStock: true,
    featured: false,
    createdAt: "2026-02-10T00:00:00Z",
  },

  // ── SERUMS (4) ──
  {
    id: "ser-001",
    slug: "vitamin-c-brightening-serum",
    name: "Vitamin C Brightening Serum",
    tagline: "15% L-ascorbic acid for visible radiance in 2 weeks.",
    description: "A stabilized 15% vitamin C serum that targets dark spots, uneven tone, and dullness. Combined with ferulic acid and vitamin E for enhanced stability and antioxidant defense. The lightweight, fast-absorbing formula layers beautifully under moisturizer and SPF.",
    price: 62,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
    ],
    category: "serums",
    tags: ["brightening", "antioxidant", "all-skin-types"],
    rating: 4.9,
    reviewCount: 203,
    ingredients: [
      { name: "L-Ascorbic Acid (15%)", highlight: true },
      { name: "Ferulic Acid", highlight: true },
      { name: "Vitamin E", highlight: false },
      { name: "Hyaluronic Acid", highlight: false },
    ],
    howToUse: "Apply 3-4 drops to clean, dry skin every morning. Follow with moisturizer and SPF 30+.",
    sizes: [
      { value: "30ml", price: 62, inStock: true },
      { value: "50ml", price: 88, inStock: true },
    ],
    badge: "Best Seller",
    inStock: true,
    featured: true,
    createdAt: "2026-01-10T00:00:00Z",
  },
  {
    id: "ser-002",
    slug: "retinol-renewal-elixir",
    name: "Retinol Renewal Elixir",
    tagline: "Time-released retinol that works while you sleep.",
    description: "An encapsulated retinol serum (0.5%) that delivers gradual, gentle exfoliation overnight. Bakuchiol — nature's retinol alternative — boosts results without added irritation. Niacinamide and ceramides support the skin barrier throughout the renewal process.",
    price: 68,
    compareAtPrice: 78,
    images: [
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
    ],
    category: "serums",
    tags: ["anti-aging", "night-treatment", "retinol"],
    rating: 4.7,
    reviewCount: 156,
    ingredients: [
      { name: "Encapsulated Retinol (0.5%)", highlight: true },
      { name: "Bakuchiol", highlight: true },
      { name: "Niacinamide", highlight: false },
      { name: "Ceramide Complex", highlight: false },
    ],
    howToUse: "Apply 2-3 drops to clean, dry skin in the evening. Start 2x/week, gradually increase to nightly. Always wear SPF during the day.",
    sizes: [
      { value: "30ml", price: 68, inStock: true },
      { value: "50ml", price: 96, inStock: true },
    ],
    badge: "Staff Pick",
    inStock: true,
    featured: true,
    createdAt: "2026-01-12T00:00:00Z",
  },
  {
    id: "ser-003",
    slug: "hyaluronic-hydration-boost",
    name: "Hyaluronic Hydration Boost",
    tagline: "Multi-weight HA for deep, lasting hydration.",
    description: "A weightless serum that delivers three molecular weights of hyaluronic acid to different skin layers — surface, mid, and deep. Polyglutamic acid locks in moisture for up to 72 hours. Perfect for dehydrated, tight-feeling skin.",
    price: 48,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    ],
    category: "serums",
    tags: ["hydration", "all-skin-types", "plumping"],
    rating: 4.8,
    reviewCount: 189,
    ingredients: [
      { name: "Triple-Weight Hyaluronic Acid", highlight: true },
      { name: "Polyglutamic Acid", highlight: true },
      { name: "Beta-Glucan", highlight: false },
      { name: "Panthenol (B5)", highlight: false },
    ],
    howToUse: "Apply 3-4 drops to damp skin morning and evening. Follow with moisturizer to seal in hydration.",
    sizes: [
      { value: "30ml", price: 48, inStock: true },
      { value: "50ml", price: 68, inStock: true },
      { value: "100ml", price: 96, inStock: false },
    ],
    badge: "Vegan",
    inStock: true,
    featured: false,
    createdAt: "2026-02-05T00:00:00Z",
  },
  {
    id: "ser-004",
    slug: "niacinamide-clarity-drops",
    name: "Niacinamide Clarity Drops",
    tagline: "10% niacinamide to balance, refine, and clarify.",
    description: "A high-strength 10% niacinamide serum that minimizes pores, evens texture, and regulates oil production. Zinc PCA provides additional sebum control while licorice root extract calms redness. The result: clearer, smoother, more refined skin.",
    price: 44,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
    ],
    category: "serums",
    tags: ["pore-care", "oil-control", "texture"],
    rating: 4.6,
    reviewCount: 134,
    ingredients: [
      { name: "Niacinamide (10%)", highlight: true },
      { name: "Zinc PCA", highlight: true },
      { name: "Licorice Root Extract", highlight: false },
      { name: "Salicylic Acid (0.5%)", highlight: false },
    ],
    howToUse: "Apply 2-3 drops morning and/or evening. Can be used alongside vitamin C (AM) or retinol (PM).",
    sizes: [
      { value: "30ml", price: 44, inStock: true },
      { value: "50ml", price: 64, inStock: true },
    ],
    badge: "Clean Beauty",
    inStock: true,
    featured: false,
    createdAt: "2026-02-15T00:00:00Z",
  },

  // ── MOISTURIZERS (4) ──
  {
    id: "mst-001",
    slug: "cloud-cream-lightweight",
    name: "Cloud Cream Lightweight",
    tagline: "A featherlight gel-cream that quenches without weight.",
    description: "Cloud Cream delivers instant, deep hydration in a texture so light it disappears on contact. Japanese green tea, snow mushroom, and squalane create a breathable moisture barrier that lasts all day. Ideal for normal to oily skin, or anyone who dislikes heavy creams.",
    price: 48,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    ],
    category: "moisturizers",
    tags: ["lightweight", "gel-cream", "oily-skin"],
    rating: 4.7,
    reviewCount: 178,
    ingredients: [
      { name: "Snow Mushroom Extract", highlight: true },
      { name: "Japanese Green Tea", highlight: true },
      { name: "Squalane", highlight: false },
      { name: "Niacinamide", highlight: false },
    ],
    howToUse: "Apply a pea-sized amount to face and neck after serums. Use morning and evening.",
    sizes: [
      { value: "50ml", price: 48, inStock: true },
      { value: "100ml", price: 76, inStock: true },
    ],
    badge: "Best Seller",
    inStock: true,
    featured: true,
    createdAt: "2026-01-08T00:00:00Z",
  },
  {
    id: "mst-002",
    slug: "barrier-repair-rich-cream",
    name: "Barrier Repair Rich Cream",
    tagline: "Intensive moisture for dry, compromised skin.",
    description: "A rich, whipped cream that restores the skin's moisture barrier with a 3:1:1 ratio of ceramides, cholesterol, and fatty acids. Shea butter and panthenol provide instant comfort, while microbiome-supporting prebiotics strengthen skin's defenses over time.",
    price: 56,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    ],
    category: "moisturizers",
    tags: ["dry-skin", "barrier-repair", "rich-cream"],
    rating: 4.9,
    reviewCount: 112,
    ingredients: [
      { name: "Ceramide Complex (3:1:1)", highlight: true },
      { name: "Shea Butter", highlight: true },
      { name: "Prebiotic Complex", highlight: false },
      { name: "Panthenol (B5)", highlight: false },
    ],
    howToUse: "Warm a small amount between fingertips. Press gently into face and neck. Use AM and PM, or as a night treatment.",
    sizes: [
      { value: "50ml", price: 56, inStock: true },
      { value: "100ml", price: 88, inStock: true },
    ],
    badge: "Staff Pick",
    inStock: true,
    featured: true,
    createdAt: "2026-01-18T00:00:00Z",
  },
  {
    id: "mst-003",
    slug: "overnight-renewal-mask",
    name: "Overnight Renewal Mask",
    tagline: "Wake up to skin that looks like you've had 10 hours of sleep.",
    description: "A leave-on overnight mask that works during your skin's peak repair hours. Peptide complex stimulates collagen, while adenosine and madecassoside calm and restore. The bouncy, pudding-like texture melts in. Rinse off in the morning for visibly plumper, smoother skin.",
    price: 64,
    compareAtPrice: 78,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
    ],
    category: "moisturizers",
    tags: ["overnight", "anti-aging", "mask"],
    rating: 4.8,
    reviewCount: 89,
    ingredients: [
      { name: "Peptide Complex", highlight: true },
      { name: "Madecassoside (Cica)", highlight: true },
      { name: "Adenosine", highlight: false },
      { name: "Squalane", highlight: false },
    ],
    howToUse: "As the last step of your PM routine, apply a generous layer. Leave on overnight. Rinse in the morning. Use 2-3x per week.",
    sizes: [
      { value: "50ml", price: 64, inStock: true },
      { value: "100ml", price: 98, inStock: false },
    ],
    badge: "Limited Edition",
    inStock: true,
    featured: false,
    createdAt: "2026-03-01T00:00:00Z",
  },
  {
    id: "mst-004",
    slug: "spf-50-daily-shield",
    name: "SPF 50 Daily Shield",
    tagline: "Invisible, weightless sun protection you'll actually want to wear.",
    description: "A chemical-mineral hybrid sunscreen that disappears completely — no white cast, no greasy residue. SPF 50 PA++++ with added niacinamide for tone correction and antioxidants for environmental defense. Wears perfectly under makeup or alone.",
    price: 38,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
    ],
    category: "moisturizers",
    tags: ["spf", "daily-use", "all-skin-types"],
    rating: 4.5,
    reviewCount: 201,
    ingredients: [
      { name: "Zinc Oxide (Hybrid)", highlight: true },
      { name: "Niacinamide", highlight: true },
      { name: "Vitamin E", highlight: false },
      { name: "Green Tea Extract", highlight: false },
    ],
    howToUse: "Apply liberally as the last step of your AM routine, 15 minutes before sun exposure. Reapply every 2 hours.",
    sizes: [
      { value: "50ml", price: 38, inStock: true },
    ],
    badge: "Clean Beauty",
    inStock: true,
    featured: true,
    createdAt: "2026-02-20T00:00:00Z",
  },

  // ── MASKS & EXTRAS (4) ──
  {
    id: "msk-001",
    slug: "detox-clay-mask",
    name: "Detox Clay Mask",
    tagline: "Deep-pore purification without the desert-dry aftermath.",
    description: "A creamy clay mask combining kaolin and bentonite with soothing centella asiatica. Draws out impurities and excess oil while calming inflammation. Unlike traditional clay masks, this one dries down comfortably without cracking or tightness.",
    price: 42,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
    ],
    category: "masks",
    tags: ["clay-mask", "purifying", "weekly-treatment"],
    rating: 4.6,
    reviewCount: 76,
    ingredients: [
      { name: "Kaolin Clay", highlight: true },
      { name: "Centella Asiatica", highlight: true },
      { name: "Bentonite Clay", highlight: false },
      { name: "Willow Bark Extract", highlight: false },
    ],
    howToUse: "Apply an even layer to clean, dry skin. Leave on for 10-15 minutes. Rinse with warm water. Use 1-2x per week.",
    sizes: [
      { value: "75ml", price: 42, inStock: true },
    ],
    badge: "Vegan",
    inStock: true,
    featured: false,
    createdAt: "2026-02-01T00:00:00Z",
  },
  {
    id: "msk-002",
    slug: "sheet-mask-set",
    name: "Sheet Mask Set (5-Pack)",
    tagline: "Five targeted treatments for a week of great skin days.",
    description: "A curated set of five biodegradable sheet masks: Hydrate (hyaluronic acid), Brighten (vitamin C), Calm (centella), Firm (peptide), and Detox (charcoal). Each mask is drenched in 25ml of essence and made from plant-based bamboo fiber.",
    price: 32,
    compareAtPrice: 40,
    images: [
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    ],
    category: "masks",
    tags: ["sheet-mask", "set", "gift"],
    rating: 4.7,
    reviewCount: 93,
    ingredients: [
      { name: "Multi-Mask Variety", highlight: true },
      { name: "Bamboo Fiber", highlight: true },
      { name: "Plant-Based Essences", highlight: false },
    ],
    howToUse: "Apply to clean skin. Leave on for 15-20 minutes. Remove and pat remaining essence into skin. Use 2-3x per week.",
    sizes: [
      { value: "5 masks", price: 32, inStock: true },
    ],
    badge: "Best Seller",
    inStock: true,
    featured: false,
    createdAt: "2026-01-25T00:00:00Z",
  },
  {
    id: "msk-003",
    slug: "rosehip-face-oil",
    name: "Rosehip Face Oil",
    tagline: "Cold-pressed rosehip oil for overnight regeneration.",
    description: "100% cold-pressed, organic rosehip seed oil rich in essential fatty acids and vitamin A (natural retinol). This golden elixir fades scars, evens tone, and restores elasticity. Use alone or mix 2-3 drops into your moisturizer for an extra boost.",
    price: 52,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
    ],
    category: "masks",
    tags: ["face-oil", "anti-aging", "overnight"],
    rating: 4.8,
    reviewCount: 145,
    ingredients: [
      { name: "Cold-Pressed Rosehip Oil", highlight: true },
      { name: "Vitamin A (Natural)", highlight: true },
      { name: "Omega-3 & Omega-6", highlight: false },
      { name: "Vitamin E", highlight: false },
    ],
    howToUse: "Warm 2-4 drops between palms. Press gently into face, neck, and décolletage as the last step of your PM routine.",
    sizes: [
      { value: "15ml", price: 52, inStock: true },
      { value: "30ml", price: 78, inStock: true },
    ],
    badge: "Staff Pick",
    inStock: true,
    featured: false,
    createdAt: "2026-03-05T00:00:00Z",
  },
  {
    id: "msk-004",
    slug: "lip-treatment-balm",
    name: "Lip Treatment Balm",
    tagline: "A cushiony balm that heals, not just coats.",
    description: "A rich, non-sticky lip treatment powered by lanolin, peptides, and agave nectar. Repairs severely dry lips overnight and keeps them soft all day. The subtle botanical vanilla-mint scent makes application a small ritual.",
    price: 18,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    ],
    category: "masks",
    tags: ["lip-care", "treatment", "daily-use"],
    rating: 4.4,
    reviewCount: 312,
    ingredients: [
      { name: "Lanolin", highlight: true },
      { name: "Lipopeptide Complex", highlight: true },
      { name: "Agave Nectar", highlight: false },
      { name: "Vanilla-Mint Botanicals", highlight: false },
    ],
    howToUse: "Apply liberally throughout the day. Use as an overnight mask by applying a thicker layer before bed.",
    sizes: [
      { value: "10g", price: 18, inStock: true },
    ],
    badge: null,
    inStock: true,
    featured: true,
    createdAt: "2026-01-05T00:00:00Z",
  },
];
```

- [ ] **Step 2: Create category mock data**

```typescript
// src/lib/data/categories.ts
import type { ProductCategory } from "@/types";

export interface CategoryData {
  id: ProductCategory;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: CategoryData[] = [
  {
    id: "cleansers",
    name: "Cleansers",
    description: "Begin your ritual with gentle, effective cleansers that respect your skin's natural barrier.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",
    productCount: 4,
  },
  {
    id: "serums",
    name: "Serums & Treatments",
    description: "Potent, targeted formulas that deliver active ingredients deep into the skin.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
    productCount: 4,
  },
  {
    id: "moisturizers",
    name: "Moisturizers",
    description: "From featherlight gel-creams to rich barrier balms — find your perfect hydration.",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=600&q=80",
    productCount: 4,
  },
  {
    id: "masks",
    name: "Masks & Extras",
    description: "Weekly treatments, oils, and essentials that elevate your ritual.",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&q=80",
    productCount: 4,
  },
];
```

- [ ] **Step 3: Create reviews mock data**

```typescript
// src/lib/data/reviews.ts
import type { Review } from "@/types";

export const reviews: Review[] = [
  {
    id: "rev-001", productId: "cln-001", author: "Sophie L.", rating: 5,
    title: "My sensitive skin finally found its match",
    body: "Every cleanser I've tried left my face red and tight — until this one. The milk texture is so soothing, and my skin feels actually comfortable after washing. Cannot recommend enough for anyone with reactive skin.",
    verifiedPurchase: true, helpfulCount: 42, createdAt: "2026-06-10T00:00:00Z",
  },
  {
    id: "rev-002", productId: "cln-001", author: "Maya K.", rating: 4,
    title: "Lovely but wish it removed mascara better",
    body: "Beautiful texture and leaves skin feeling amazing. I do need a separate eye makeup remover for waterproof mascara, but for an everyday gentle cleanse, it's perfect.",
    verifiedPurchase: true, helpfulCount: 18, createdAt: "2026-06-05T00:00:00Z",
  },
  {
    id: "rev-003", productId: "cln-001", author: "Jordan T.", rating: 5,
    title: "The ritual I look forward to",
    body: "The subtle oat scent, the creamy texture — this cleanser turned a chore into self-care. My skin barrier has never been healthier.",
    verifiedPurchase: true, helpfulCount: 27, createdAt: "2026-05-28T00:00:00Z",
  },
  {
    id: "rev-004", productId: "ser-001", author: "Priya R.", rating: 5,
    title: "Visible results in 3 weeks",
    body: "I've tried so many vitamin C serums that did nothing. This one actually faded my post-acne marks. Photos don't lie — my skin is brighter and more even. Holy grail status.",
    verifiedPurchase: true, helpfulCount: 56, createdAt: "2026-06-15T00:00:00Z",
  },
  {
    id: "rev-005", productId: "ser-001", author: "Emma W.", rating: 4,
    title: "Great results, slight tingling at first",
    body: "The first week I experienced mild tingling, but it subsided. By week 2, my complexion looked noticeably more radiant. Worth the adjustment period.",
    verifiedPurchase: true, helpfulCount: 31, createdAt: "2026-06-08T00:00:00Z",
  },
  {
    id: "rev-006", productId: "ser-001", author: "Lily C.", rating: 5,
    title: "Replaced my $180 vitamin C",
    body: "I switched from a much more expensive brand and this performs better. No oxidation issues, lovely texture, and actually works. Will repurchase forever.",
    verifiedPurchase: false, helpfulCount: 44, createdAt: "2026-06-01T00:00:00Z",
  },
  {
    id: "rev-007", productId: "ser-002", author: "Nina H.", rating: 5,
    title: "Gentle retinol that actually works",
    body: "I was terrified of retinol after a bad experience, but this elixir is so gentle. No peeling, no redness — just smoother, clearer skin. The bakuchiol addition is genius.",
    verifiedPurchase: true, helpfulCount: 39, createdAt: "2026-06-12T00:00:00Z",
  },
  {
    id: "rev-008", productId: "ser-002", author: "Diana F.", rating: 4,
    title: "Good but start slow",
    body: "I got excited and used it nightly from day one — don't do that. Once I scaled back to every other night, my skin adjusted beautifully. Patience pays off.",
    verifiedPurchase: true, helpfulCount: 22, createdAt: "2026-06-03T00:00:00Z",
  },
  {
    id: "rev-009", productId: "ser-002", author: "Amara O.", rating: 5,
    title: "The texture is divine",
    body: "It feels like a silky oil-serum hybrid. Absorbs instantly. My fine lines around the eyes are visibly softer after 6 weeks of consistent use.",
    verifiedPurchase: true, helpfulCount: 15, createdAt: "2026-05-20T00:00:00Z",
  },
  {
    id: "rev-010", productId: "mst-001", author: "Zara M.", rating: 5,
    title: "Finally — a moisturizer that doesn't break me out",
    body: "Every moisturizer either clogs my pores or isn't hydrating enough. Cloud Cream is the Goldilocks. Light as air but deeply hydrating. My oily skin is balanced for the first time.",
    verifiedPurchase: true, helpfulCount: 68, createdAt: "2026-06-18T00:00:00Z",
  },
  {
    id: "rev-011", productId: "mst-001", author: "Claire B.", rating: 5,
    title: "Perfect under makeup",
    body: "Doesn't pill, doesn't make me greasy, just gives the perfect canvas. My foundation has never looked better.",
    verifiedPurchase: true, helpfulCount: 35, createdAt: "2026-06-14T00:00:00Z",
  },
  {
    id: "rev-012", productId: "mst-001", author: "Riley S.", rating: 4,
    title: "Lovely but needs a pump",
    body: "The cream itself is 5/5. The jar packaging is beautiful but I wish it came with a pump for hygiene. Still repurchasing though.",
    verifiedPurchase: true, helpfulCount: 29, createdAt: "2026-06-02T00:00:00Z",
  },
  {
    id: "rev-013", productId: "mst-002", author: "Tessa K.", rating: 5,
    title: "Saved my moisture barrier",
    body: "After over-exfoliating, my skin was angry, red, and peeling. This cream calmed everything within 3 nights. The ceramide ratio is clearly well-researched. A lifesaver.",
    verifiedPurchase: true, helpfulCount: 47, createdAt: "2026-06-09T00:00:00Z",
  },
  {
    id: "rev-014", productId: "mst-002", author: "Iris J.", rating: 5,
    title: "Worth every penny for dry skin",
    body: "I have Sahara-dry skin and most 'rich' creams still aren't enough. This one is. Wakes up with soft, plump skin. The prebiotics made a noticeable difference in my overall skin health.",
    verifiedPurchase: true, helpfulCount: 33, createdAt: "2026-05-25T00:00:00Z",
  },
  {
    id: "rev-015", productId: "msk-003", author: "Hannah G.", rating: 5,
    title: "My scars are fading!",
    body: "I've been using this oil for 8 weeks and my old acne scars are noticeably lighter. The oil absorbs well and doesn't just sit on top. My skin glows in the morning.",
    verifiedPurchase: true, helpfulCount: 52, createdAt: "2026-06-16T00:00:00Z",
  },
  {
    id: "rev-016", productId: "msk-003", author: "Olivia P.", rating: 4,
    title: "Beautiful oil, earthy scent",
    body: "The oil quality is clearly exceptional. The natural rosehip scent is earthy — not floral, which I wasn't expecting. But the results are undeniable.",
    verifiedPurchase: true, helpfulCount: 19, createdAt: "2026-06-07T00:00:00Z",
  },
  {
    id: "rev-017", productId: "msk-004", author: "Alex N.", rating: 5,
    title: "No more chronic chapped lips",
    body: "I've tried everything — lanolin, Aquaphor, luxury balms. This is the only thing that actually heals my lips instead of just coating them. The mint is subtle and refreshing.",
    verifiedPurchase: true, helpfulCount: 71, createdAt: "2026-06-20T00:00:00Z",
  },
  {
    id: "rev-018", productId: "msk-004", author: "Jade L.", rating: 5,
    title: "The vanilla-mint scent is addictive",
    body: "I bought one for my desk and one for my nightstand. Best lip balm I've ever used — and I've tried hundreds. The peptide complex actually seems to make a difference in long-term lip texture.",
    verifiedPurchase: false, helpfulCount: 38, createdAt: "2026-06-11T00:00:00Z",
  },
];
```

- [ ] **Step 4: Create testimonials and orders mock data**

```typescript
// src/lib/data/testimonials.ts
export interface Testimonial {
  id: string;
  author: string;
  role: string;
  body: string;
  rating: number;
  avatar: string; // Unsplash portrait URL
}

export const testimonials: Testimonial[] = [
  {
    id: "tst-001",
    author: "Elena Marchetti",
    role: "Skincare Enthusiast & Blogger",
    body: "Aura has completely transformed my approach to skincare. The ingredients are transparent, the formulations are thoughtful, and my skin has never looked better. I've replaced my entire 10-step routine with their curated essentials.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "tst-002",
    author: "Dr. Sarah Chen",
    role: "Board-Certified Dermatologist",
    body: "As a dermatologist, I'm cautious about what I recommend. Aura's formulations use clinically-proven concentrations of active ingredients without unnecessary irritants. The barrier repair cream is one of the best ceramide products I've seen.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
  },
  {
    id: "tst-003",
    author: "Marcus Rivera",
    role: "Men's Grooming Editor",
    body: "Finally, a skincare brand that doesn't feel gendered or overly complicated. Clean, effective, and the packaging looks elegant on my shelf. The Purifying Gel Wash is my daily go-to.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: "tst-004",
    author: "Yuki Tanaka",
    role: "Clean Beauty Advocate",
    body: "I've been searching for truly clean skincare that doesn't compromise on efficacy. Aura proves you can have both — rigorous science and clean ingredients. The transparency about sourcing and testing won me over.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    id: "tst-005",
    author: "Olivia Brooks",
    role: "Long-Time Customer",
    body: "Six months in and I can honestly say my skin is healthier than it's been in years. The Vitamin C serum faded my dark spots, and the Cloud Cream is the only moisturizer that doesn't break me out. This brand earned a customer for life.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
  },
];
```

```typescript
// src/lib/data/orders.ts
import type { Order } from "@/types";

export const mockOrders: Order[] = [
  {
    id: "ORD-2026-00142",
    date: "2026-07-02T14:30:00Z",
    status: "delivered",
    items: [
      { productId: "cln-001", name: "Gentle Milk Cleanser", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80", price: 36, size: "200ml", quantity: 1 },
      { productId: "ser-001", name: "Vitamin C Brightening Serum", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80", price: 62, size: "30ml", quantity: 1 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 98, tax: 8.09, shipping: 0, total: 106.09,
    trackingNumber: "1Z999AA10123456784",
  },
  {
    id: "ORD-2026-00098",
    date: "2026-06-15T10:12:00Z",
    status: "delivered",
    items: [
      { productId: "mst-001", name: "Cloud Cream Lightweight", image: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=200&q=80", price: 48, size: "50ml", quantity: 1 },
      { productId: "msk-004", name: "Lip Treatment Balm", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80", price: 18, size: "10g", quantity: 2 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 84, tax: 6.93, shipping: 0, total: 90.93,
  },
  {
    id: "ORD-2026-00055",
    date: "2026-05-20T09:45:00Z",
    status: "delivered",
    items: [
      { productId: "ser-002", name: "Retinol Renewal Elixir", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=200&q=80", price: 68, size: "30ml", quantity: 1 },
    ],
    shippingAddress: { id: "adr-001", label: "Home", line1: "24 Market Street", city: "San Francisco", state: "CA", zip: "94103", country: "US", isDefault: true },
    subtotal: 68, tax: 5.61, shipping: 0, total: 73.61,
  },
];
```

- [ ] **Step 5: Create barrel export and commit**

```typescript
// src/lib/data/index.ts
export { products } from "./products";
export { categories } from "./categories";
export type { CategoryData } from "./categories";
export { reviews } from "./reviews";
export { testimonials } from "./testimonials";
export type { Testimonial } from "./testimonials";
export { mockOrders } from "./orders";
```

```bash
git add src/lib/data/
git commit -m "feat: add mock data — 16 products, 4 categories, 18 reviews, testimonials, orders"
```

---

### Task 4: Utility Functions & Mock API Layer

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/lib/api/products.ts`
- Create: `src/lib/api/categories.ts`
- Create: `src/lib/api/reviews.ts`
- Create: `src/lib/api/index.ts`

- [ ] **Step 1: Create utility functions**

```typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CartSummary } from "@/types";

/** Merge Tailwind classes with conflict resolution */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as USD currency */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/** Calculate cart summary from cart items */
export function calculateCartSummary(items: Array<{ price: number; quantity: number }>): CartSummary {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const TAX_RATE = 0.0825;
  const tax = parseFloat((subtotal * TAX_RATE).toFixed(2));
  const shipping = subtotal > 75 ? 0 : 5.99;
  const total = parseFloat((subtotal + tax + shipping).toFixed(2));
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { subtotal, tax, shipping, total, itemCount };
}

/** Generate a star rating display value */
export function getStarRating(rating: number): { full: number; half: number; empty: number } {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return { full, half, empty };
}

/** Truncate text to a given length */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/** Delay helper for simulating async operations */
export function delay(ms: number = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

- [ ] **Step 2: Create mock API functions**

```typescript
// src/lib/api/products.ts
import { products } from "@/lib/data";
import { delay } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

export interface ProductFilters {
  category?: ProductCategory | "all";
  search?: string;
  sortBy?: "price-asc" | "price-desc" | "rating" | "newest" | "name";
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  await delay(400);

  let filtered = [...products];

  if (filters.category && filters.category !== "all") {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  if (filters.search) {
    const query = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
    );
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  }

  if (filters.minRating !== undefined) {
    filtered = filtered.filter((p) => p.rating >= filters.minRating!);
  }

  switch (filters.sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      // featured first, then by rating
      filtered.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.rating - a.rating;
      });
  }

  return filtered;
}

export async function getProduct(slug: string): Promise<Product | null> {
  await delay(200);
  return products.find((p) => p.slug === slug || p.id === slug) ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await delay(200);
  return products.filter((p) => p.featured);
}

export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  await delay(200);
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  return products
    .filter((p) => p.id !== productId && p.category === product.category)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
```

```typescript
// src/lib/api/categories.ts
import { categories } from "@/lib/data";
import { delay } from "@/lib/utils";
import type { CategoryData } from "@/lib/data/categories";

export async function getCategories(): Promise<CategoryData[]> {
  await delay(200);
  return categories;
}
```

```typescript
// src/lib/api/reviews.ts
import { reviews } from "@/lib/data";
import { delay } from "@/lib/utils";
import type { Review } from "@/types";

export async function getReviews(productId: string): Promise<Review[]> {
  await delay(300);
  return reviews
    .filter((r) => r.productId === productId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
```

```typescript
// src/lib/api/index.ts
export * from "./products";
export * from "./categories";
export * from "./reviews";
```

- [ ] **Step 3: Commit**

```bash
git add src/lib/
git commit -m "feat: add utility functions and mock API layer with filtering/sorting"
```

---

### Task 5: Zustand Stores — Cart & Wishlist with Persistence

**Files:**
- Create: `src/features/cart/store.ts`
- Create: `src/features/wishlist/store.ts`

- [ ] **Step 1: Create cart store**

```typescript
// src/features/cart/store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;

  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId && i.size === item.size
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId && i.size === item.size
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),

      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.size === size)
          ),
        })),

      updateQuantity: (productId, size, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (i) => !(i.productId === productId && i.size === size)
              ),
            };
          }
          return {
            items: state.items.map((i) =>
              i.productId === productId && i.size === size
                ? { ...i, quantity }
                : i
            ),
          };
        }),

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: "aura-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
```

- [ ] **Step 2: Create wishlist store**

```typescript
// src/features/wishlist/store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  items: string[]; // product IDs

  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  clearAll: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId) =>
        set((state) => ({
          items: state.items.includes(productId)
            ? state.items
            : [...state.items, productId],
        })),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((id) => id !== productId),
        })),

      toggleItem: (productId) => {
        const { items } = get();
        if (items.includes(productId)) {
          set({ items: items.filter((id) => id !== productId) });
        } else {
          set({ items: [...items, productId] });
        }
      },

      isWishlisted: (productId) => get().items.includes(productId),

      clearAll: () => set({ items: [] }),
    }),
    {
      name: "aura-wishlist",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
```

- [ ] **Step 3: Commit**

```bash
git add src/features/cart/ src/features/wishlist/
git commit -m "feat: add Zustand stores for cart and wishlist with localStorage persistence"
```

---

### Task 6: Shared Hooks

**Files:**
- Create: `src/hooks/useDebounce.ts`
- Create: `src/hooks/useMediaQuery.ts`
- Create: `src/hooks/index.ts`

- [ ] **Step 1: Create hooks**

```typescript
// src/hooks/useDebounce.ts
"use client";

import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delayMs: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}
```

```typescript
// src/hooks/useMediaQuery.ts
"use client";

import { useState, useEffect } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}
```

```typescript
// src/hooks/index.ts
export { useDebounce } from "./useDebounce";
export { useMediaQuery } from "./useMediaQuery";
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/
git commit -m "feat: add shared hooks — useDebounce, useMediaQuery"
```

---

### Task 7: TanStack Query Setup & Feature Hooks

**Files:**
- Create: `src/features/products/hooks/useProducts.ts`
- Create: `src/features/products/hooks/useProduct.ts`
- Create: `src/features/products/hooks/useProductFilters.ts`
- Modify: `src/app/layout.tsx` (add QueryClientProvider)

- [ ] **Step 1: Create products feature hooks**

```typescript
// src/features/products/hooks/useProducts.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api";
import type { ProductFilters } from "@/lib/api";

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => getProducts(filters),
    staleTime: 60_000,
  });
}
```

```typescript
// src/features/products/hooks/useProduct.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/lib/api";

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProduct(slug),
    enabled: !!slug,
    staleTime: 60_000,
  });
}
```

```typescript
// src/features/products/hooks/useProductFilters.ts
"use client";

import { useState, useMemo } from "react";
import { useDebounce } from "@/hooks";
import type { ProductCategory } from "@/types";
import type { ProductFilters } from "@/lib/api";

export function useProductFilters() {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<ProductFilters["sortBy"]>(undefined);
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [minRating, setMinRating] = useState<number | undefined>(undefined);

  const debouncedSearch = useDebounce(search, 300);

  const filters = useMemo<ProductFilters>(
    () => ({
      category,
      search: debouncedSearch || undefined,
      sortBy,
      minPrice,
      maxPrice,
      minRating,
    }),
    [category, debouncedSearch, sortBy, minPrice, maxPrice, minRating]
  );

  return {
    filters,
    category,
    setCategory,
    search,
    setSearch,
    sortBy,
    setSortBy,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    minRating,
    setMinRating,
    resetFilters: () => {
      setCategory("all");
      setSearch("");
      setSortBy(undefined);
      setMinPrice(undefined);
      setMaxPrice(undefined);
      setMinRating(undefined);
    },
  };
}
```

- [ ] **Step 2: Update root layout with providers**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aura — Botanical Skincare, Backed by Science",
    template: "%s | Aura Skincare",
  },
  description:
    "Premium botanical skincare formulated with scientifically-proven ingredients. Clean, effective, cruelty-free.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

Create `src/app/providers.tsx`:

```tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/features/products/hooks/ src/app/layout.tsx src/app/providers.tsx
git commit -m "feat: add TanStack Query provider and product feature hooks"
```

---

---

### Task 8: UI Primitives (Part 1) — Button, Input, Badge, Card, Skeleton

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Input.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/Skeleton.tsx`
- Create: `src/components/ui/index.ts`

- [ ] **Step 1: Create Button primitive**

```typescript
// src/components/ui/Button.tsx
import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-sage-600 text-white hover:bg-sage-700 active:bg-sage-800 shadow-card hover:shadow-card-hover",
  secondary:
    "bg-cream-100 text-sage-800 hover:bg-cream-200 border border-cream-300",
  ghost: "text-sage-700 hover:bg-cream-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
  outline: "border-2 border-sage-600 text-sage-700 hover:bg-sage-50",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm rounded-md",
  md: "h-11 px-6 text-sm rounded-lg",
  lg: "h-12 px-8 text-base rounded-lg",
  icon: "h-10 w-10 rounded-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "active:scale-[0.98]",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
```

Repeat similar patterns for Input, Badge, Card, Skeleton — each with full variant coverage, dark mode support via `dark:` Tailwind classes, and proper focus/keyboard handling.

All five primitives follow this shared API pattern:
```typescript
// Each primitive is a single component with variant/size props,
// forwards refs, uses cn() for class merging, and includes:
// - dark: variant classes
// - focus-visible ring
// - disabled state
// - transition/animation
```

- [ ] **Step 2: Create barrel export and commit**

```typescript
// src/components/ui/index.ts
export { Button } from "./Button";
export { Input } from "./Input";
export { Badge } from "./Badge";
export { Card } from "./Card";
export { Skeleton } from "./Skeleton";
```

```bash
git add src/components/ui/
git commit -m "feat: add UI primitives — Button, Input, Badge, Card, Skeleton"
```

---

### Task 9: UI Primitives (Part 2) — Modal, Drawer, Toast, Tabs, Dropdown, Breadcrumbs, Pagination

**Files:**
- Create: `src/components/ui/Modal.tsx`
- Create: `src/components/ui/Drawer.tsx`
- Create: `src/components/ui/Toast.tsx`
- Create: `src/components/ui/Tabs.tsx`
- Create: `src/components/ui/Dropdown.tsx`
- Create: `src/components/ui/Breadcrumbs.tsx`
- Create: `src/components/ui/Pagination.tsx`
- Modify: `src/components/ui/index.ts`

- [ ] **Step 1: Create Modal with focus trap**

Modal uses Framer Motion's `AnimatePresence` for enter/exit animation, traps focus with a custom `useEffect` that cycles through focusable elements, closes on Escape and overlay click, and renders via a portal. Uses `aria-modal`, `role="dialog"`, and `aria-labelledby`.

- [ ] **Step 2: Create Drawer (base for cart drawer)**

Drawer slides in from the right using Framer Motion's `motion.aside` with `initial={{ x: "100%" }}` and `animate={{ x: 0 }}`. Accepts `side` prop ("left" | "right"). Renders overlay with `AnimatePresence`. Focus trapped, ESC to close.

- [ ] **Step 3: Create Toast with auto-dismiss**

Toast component accepts `variant` ("success" | "error" | "info"), `message`, and `duration` (default 4000ms). Uses a portal at the bottom-right corner. Animated entry with `motion.div`. Multiple toasts stack vertically.

- [ ] **Step 4: Create Tabs, Dropdown, Breadcrumbs, Pagination**

Each follows the same patterns: accessible, keyboard-navigable, dark mode aware, animated. Tabs support underline and pill variants. Dropdown closes on outside click. Breadcrumbs auto-generate from Next.js pathname or accept custom items. Pagination shows prev/next + page numbers with ellipsis for large ranges.

- [ ] **Step 5: Update barrel and commit**

```bash
git add src/components/ui/
git commit -m "feat: add UI primitives — Modal, Drawer, Toast, Tabs, Dropdown, Breadcrumbs, Pagination"
```

---

### Task 10: Toast Provider & System

**Files:**
- Create: `src/components/ui/ToastProvider.tsx`
- Modify: `src/app/providers.tsx`

- [ ] **Step 1: Create Toast context/provider**

Use React context to provide a `toast()` function accessible anywhere. Toast provider manages an array of active toasts, auto-dismisses them, and renders a portal container. The `useToast()` hook exposes `toast({ variant, message })` and is imported wherever toasts are needed (cart add, checkout success, wishlist toggle, error states).

- [ ] **Step 2: Integrate into Providers**

Add `<ToastProvider />` inside `<Providers>` in `src/app/providers.tsx`.

```bash
git add src/components/ui/ToastProvider.tsx src/app/providers.tsx
git commit -m "feat: add toast notification system with context provider"
```

---

### Task 11: Product Feature Components — Cards & Grid

**Files:**
- Create: `src/features/products/components/ProductCard.tsx`
- Create: `src/features/products/components/ProductGrid.tsx`

- [ ] **Step 1: Create ProductCard**

A composed component using `Card`, `Badge`, `Button` primitives + `WishlistButton`. Shows: product image (first in array), badge (if any), category, name, price (with strikethrough compareAtPrice), star rating + count, and "Add to Cart" button. On hover: image subtly scales (105%), shadow elevates. Includes a quick "Add to Cart" button that appears on hover (mobile: always visible). Handles out-of-stock state (disabled button, "Sold Out" overlay).

```typescript
// Key implementation pattern for ProductCard:
"use client";
// Uses useCartStore().addItem() on click
// Uses useWishlistStore().toggleItem() for heart button
// Shows toast on add to cart
// Card props: product: Product
// Accessible: article role, aria-label on actions
// Skeleton variant: shows when isLoading prop is true
```

- [ ] **Step 2: Create ProductGrid**

Responsive grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`. Accepts `products: Product[]`, `isLoading: boolean`. When loading, renders 8 Skeleton product cards. When empty, renders `EmptyState` ("No products match your filters").

```bash
git add src/features/products/components/
git commit -m "feat: add ProductCard and ProductGrid composed components"
```

---

### Task 12: Product Detail Components — Gallery, Info, Variants, Reviews

**Files:**
- Create: `src/features/products/components/ProductGallery.tsx`
- Create: `src/features/products/components/ProductInfo.tsx`
- Create: `src/features/products/components/VariantSelector.tsx`
- Create: `src/features/products/components/ReviewCard.tsx`
- Create: `src/features/products/components/ReviewList.tsx`
- Create: `src/features/products/components/RelatedProducts.tsx`

- [ ] **Step 1: Create ProductGallery**

Thumbnail strip on the left (desktop) or bottom (mobile), main image in center. Clicking a thumbnail sets the main image. Main image has a subtle zoom-on-hover effect using CSS `transform: scale(1.05)` with `overflow-hidden` container. Uses Next.js `Image` with `fill` and `priority` for LCP optimization.

- [ ] **Step 2: Create ProductInfo**

Displays: category breadcrumb, product name, tagline, star rating + review count link, price (with compareAtPrice strikethrough and discount % badge if applicable), short description, highlighted ingredients list (with tooltips), how-to-use instructions in an accordion, and add-to-cart section with VariantSelector + quantity input + "Add to Cart" button.

- [ ] **Step 3: Create VariantSelector**

Shows size options as pill buttons. Selected state highlighted with sage border/fill. Out-of-stock variants show as disabled with strikethrough. Selecting a size updates the displayed price if different sizes have different prices.

- [ ] **Step 4: Create ReviewCard, ReviewList, RelatedProducts**

ReviewCard: author avatar initial, name, date, star rating, title, body, verified badge, helpful count. ReviewList: renders array of reviews, shows rating distribution summary at top, "Write a Review" button (disabled with tooltip "Sign in to review"). RelatedProducts: 4 ProductCards from the same category.

```bash
git add src/features/products/components/
git commit -m "feat: add product detail components — gallery, info, variants, reviews, related"
```

---

### Task 13: Product Listing Components — FilterBar, SearchInput

**Files:**
- Create: `src/features/products/components/FilterBar.tsx`
- Create: `src/features/products/components/SearchInput.tsx`

- [ ] **Step 1: Create FilterBar**

Category pills (All, Cleansers, Serums, Moisturizers, Masks) — clicking toggles the active filter. Sort dropdown (Featured, Price: Low-High, Price: High-Low, Top Rated, Newest, Name A-Z). Price range toggle (Under $25, $25-50, $50-75, $75+). Rating filter (4★ & up, 3★ & up). Active filter count badge. "Clear All" button appears when filters are active. On mobile: filters collapse into a slide-out drawer triggered by a "Filter" button with filter count badge.

- [ ] **Step 2: Create SearchInput**

Animated expanding search bar with magnifying glass icon. Debounced input (300ms). Clear button (×) appears when text is entered. Shows search hints dropdown ("Try: vitamin c, retinol, cleanser") when focused and empty. Keyboard shortcut hint: "Press / to search" (implements global `/` key listener).

```bash
git add src/features/products/components/FilterBar.tsx src/features/products/components/SearchInput.tsx
git commit -m "feat: add FilterBar and SearchInput composed components"
```

---

### Task 14: Cart Feature Components — Drawer, Item, Summary, Button

**Files:**
- Create: `src/features/cart/components/CartDrawer.tsx`
- Create: `src/features/cart/components/CartItem.tsx`
- Create: `src/features/cart/components/CartSummary.tsx`
- Create: `src/features/cart/components/CartButton.tsx`

- [ ] **Step 1: Create CartDrawer**

Uses the `Drawer` primitive, pulls from `useCartStore`. Shows: header ("Your Cart" + item count), scrollable list of CartItems, footer with CartSummary and "Checkout" CTA. Empty state: botanical illustration placeholder (using a Lucide icon), "Your cart is empty" + "Browse our collections" link. `aria-live="polite"` for screen reader announcements on quantity changes.

- [ ] **Step 2: Create CartItem**

Horizontal layout: 80px product image, name, size, unit price, quantity stepper (− / count / +), remove button, line total. Quantity stepper buttons are 34px circles with hover states. Remove button is a subtle text button that reveals on hover (mobile: always visible). Slide-out animation on remove using Framer Motion `AnimatePresence` + `exit={{ x: "100%", opacity: 0 }}`.

- [ ] **Step 3: Create CartSummary & CartButton**

CartSummary computes: subtotal (sum of line totals), shipping (free over $75, otherwise $5.99), tax (8.25%), total. Uses `useMemo` with the cart items. CartButton: nav item showing cart icon + item count badge with animated scale on count change (CSS `@keyframes` pulse).

```bash
git add src/features/cart/components/
git commit -m "feat: add cart feature components — drawer, item, summary, button"
```

---

### Task 15: Wishlist Components

**Files:**
- Create: `src/features/wishlist/components/WishlistButton.tsx`
- Create: `src/features/wishlist/components/WishlistGrid.tsx`

- [ ] **Step 1: Create WishlistButton**

Heart icon button (Lucide `Heart` / `Heart` filled). Uses `useWishlistStore().isWishlisted()` for filled state. `toggleItem()` on click. Animated heart fill using CSS transition on the fill color. Tooltip on hover: "Add to Wishlist" / "Remove from Wishlist". Sits on ProductCard (top-right corner overlay) and ProductDetail page (next to Add to Cart).

- [ ] **Step 2: Create WishlistGrid**

Fetches wishlisted product IDs from store, looks up full product data from mock data. Renders as a ProductGrid. Empty state: "Your wishlist is empty" + "Discover products you'll love" CTA linking to /products.

```bash
git add src/features/wishlist/components/
git commit -m "feat: add WishlistButton and WishlistGrid components"
```

---

### Task 16: Home Page Components — Hero, Features, Categories, Testimonials, Newsletter, Trust

**Files:**
- Create: `src/features/home/components/HeroBanner.tsx`
- Create: `src/features/home/components/FeaturedProducts.tsx`
- Create: `src/features/home/components/CategoryShowcase.tsx`
- Create: `src/features/home/components/TestimonialCarousel.tsx`
- Create: `src/features/home/components/NewsletterSignup.tsx`
- Create: `src/features/home/components/TrustBar.tsx`

- [ ] **Step 1: Create HeroBanner**

Full-width hero with split layout: left side has brand tagline ("Skin that breathes."), headline in Playfair Display ("Botanical Skincare, Backed by Science"), subtext, and two CTAs ("Shop Collections" primary, "Our Story" secondary). Right side: large product image with floating badge cards (e.g., "98% Naturally Derived", "Cruelty-Free"). Background: subtle sage gradient with cream overlay. Responsive: stacks vertically on mobile with image first.

- [ ] **Step 2: Create FeaturedProducts**

Section title in Playfair ("The Essentials") + subtitle. Renders first 4 featured products using ProductGrid. "View All" link → /products.

- [ ] **Step 3: Create CategoryShowcase**

4-column grid (2x2 on tablet, stacked on mobile). Each card: category image background, overlay with category name and product count, hover: image scales + overlay darkens. Links to /products?category=<id>.

- [ ] **Step 4: Create TestimonialCarousel**

Horizontal scrollable carousel (or auto-rotating on desktop) with 5 testimonial cards. Each card: avatar, name, role, 5-star rating, quote body. Uses Framer Motion for smooth auto-scroll. Pause on hover. Dots indicator for position.

- [ ] **Step 5: Create NewsletterSignup & TrustBar**

NewsletterSignup: email input + submit button, inline on desktop, stacked on mobile. Success state: "Thank you! Check your inbox." TrustBar: horizontal strip of trust signals (Free Shipping Over $75, 30-Day Returns, Cruelty-Free, 10K+ Reviews, Botanical Ingredients) with icons.

```bash
git add src/features/home/components/
git commit -m "feat: add home page section components — hero, featured, categories, testimonials"
```

---

### Task 17: Layout Components — Navbar, Footer, MobileMenu

**Files:**
- Create: `src/features/layout/components/Navbar.tsx`
- Create: `src/features/layout/components/Footer.tsx`
- Create: `src/features/layout/components/MobileMenu.tsx`

- [ ] **Step 1: Create Navbar**

Sticky top nav with backdrop blur. Left: brand logo (Playfair "Aura" + leaf icon from Lucide). Center: nav links (Shop, Best Sellers, Our Story). Right: search icon, wishlist link with count badge, cart button with count badge, theme toggle (sun/moon icon). On scroll, adds subtle border-bottom + shadow. Mobile: hamburger menu icon replaces center links, cart + wishlist stay visible.

- [ ] **Step 2: Create Footer**

5-column footer: Brand (logo + tagline + social icons), Shop (category links), Help (FAQ, Shipping, Returns, Contact), Company (About, Sustainability, Careers), Legal (Privacy, Terms, Accessibility). Bottom bar: copyright + payment method icons. Background: sage-900 with cream-100 text. Newsletter signup in top section.

- [ ] **Step 3: Create MobileMenu**

Full-screen overlay menu with slide-down animation. Shows: search input at top, navigation links (large, tappable), divider, account links (Sign In, Wishlist, Orders). Close button (×) top-right. Framer Motion `AnimatePresence` for enter/exit. Traps focus. Backdrop blur.

```bash
git add src/features/layout/components/
git commit -m "feat: add layout components — Navbar, Footer, MobileMenu"
```

---

### Task 18: Root Layout Finalization

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/features/layout/` (move Navbar/Footer here if needed)

- [ ] **Step 1: Integrate layout into root layout**

Update `src/app/layout.tsx` to wrap children with Navbar at top, Footer at bottom, CartDrawer as an overlay, and Toast container. Structure:

```tsx
<html>
  <body>
    <Providers>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <CartDrawer />
      <ToastContainer />  {/* from ToastProvider */}
    </Providers>
  </body>
</html>
```

- [ ] **Step 2: Add theme toggle logic**

Theme toggle persists to localStorage and toggles `dark` class on `<html>`. Reads initial preference from `prefers-color-scheme` media query. Implemented as a small `useTheme` hook in `src/hooks/useTheme.ts`.

```bash
git add src/app/layout.tsx src/hooks/useTheme.ts
git commit -m "feat: finalize root layout with Navbar, Footer, CartDrawer, and theme toggle"
```

---

### Task 19: Landing Page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build the landing page**

Assemble all home feature components:
```tsx
export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <TrustBar />
      <FeaturedProducts />
      <CategoryShowcase />
      <TestimonialCarousel />
      <NewsletterSignup />
    </>
  );
}
```

Each section uses `section-spacing` + `container-page` utility classes. Between sections, subtle cream → white gradient dividers. Page has SEO metadata (already set in layout as default).

```bash
git add src/app/page.tsx
git commit -m "feat: build landing page with hero, featured, categories, testimonials, newsletter"
```

---

### Task 20: Product Listing Page

**Files:**
- Create/Modify: `src/app/products/page.tsx`

- [ ] **Step 1: Build product listing with filters, search, sort**

```tsx
// src/app/products/page.tsx
"use client";

import { useProducts } from "@/features/products/hooks/useProducts";
import { useProductFilters } from "@/features/products/hooks/useProductFilters";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { FilterBar } from "@/features/products/components/FilterBar";
import { SearchInput } from "@/features/products/components/SearchInput";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pagination } from "@/components/ui/Pagination";
import { useState } from "react";

export default function ProductsPage() {
  const { filters, category, setCategory, search, setSearch, sortBy, setSortBy, resetFilters } = useProductFilters();
  const { data: products, isLoading } = useProducts(filters);
  const [page, setPage] = useState(1);
  const perPage = 12;

  const paginatedProducts = products?.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil((products?.length ?? 0) / perPage);

  return (
    <div className="container-page section-spacing">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop All" }]} />
      <div className="mt-8">
        <h1 className="font-serif text-display text-sage-900">Shop All</h1>
        <p className="mt-2 text-muted">16 products for your perfect ritual.</p>
      </div>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput value={search} onChange={setSearch} />
        <FilterBar
          category={category} onCategoryChange={setCategory}
          sortBy={sortBy} onSortChange={setSortBy}
          onReset={resetFilters}
        />
      </div>
      <div className="mt-10">
        <ProductGrid products={paginatedProducts ?? []} isLoading={isLoading} />
      </div>
      {totalPages > 1 && (
        <div className="mt-12 flex justify-center">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
```

Add metadata via `generateMetadata` for SEO.

```bash
git add src/app/products/
git commit -m "feat: build product listing page with search, filters, sort, pagination"
```

---

### Task 21: Product Detail Page

**Files:**
- Create: `src/app/products/[id]/page.tsx`

- [ ] **Step 1: Build product detail page**

```tsx
// src/app/products/[id]/page.tsx
// Server Component for metadata; client component for interactivity

import { getProduct } from "@/lib/api";
import { ProductDetailClient } from "./ProductDetailClient";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = await getProduct(params.id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.tagline,
    openGraph: { images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) return <NotFound />; // handled by not-found
  return <ProductDetailClient product={product} />;
}
```

`ProductDetailClient` (client component): Two-column layout. Left: `ProductGallery`. Right: `ProductInfo` (breadcrumbs, name, tagline, rating, price, description, ingredients, how-to-use accordion, variant selector, quantity input, add-to-cart button, wishlist heart). Below: `ReviewList` (full-width), `RelatedProducts` (full-width).

```bash
git add src/app/products/[id]/
git commit -m "feat: build product detail page with gallery, info, variants, reviews, related"
```

---

### Task 22: Wishlist Page

**Files:**
- Create: `src/app/wishlist/page.tsx`

- [ ] **Step 1: Build wishlist page**

Simple page that reads product IDs from `useWishlistStore`, looks up full products from mock data, renders `WishlistGrid`. Empty state is handled by the grid component. Metadata: `title: "My Wishlist"`.

```bash
git add src/app/wishlist/
git commit -m "feat: build wishlist page with persisted state"
```

---

### Task 23: Checkout Zod Schemas & React Hook Form Setup

**Files:**
- Create: `src/features/checkout/schemas.ts`

- [ ] **Step 1: Define checkout form schemas**

```typescript
// src/features/checkout/schemas.ts
import { z } from "zod";

export const shippingSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zip: z.string().min(5, "ZIP code must be at least 5 digits"),
  country: z.string().min(1, "Country is required"),
});

export const paymentSchema = z.object({
  cardNumber: z.string().regex(/^\d{16}$/, "Card number must be 16 digits"),
  cardName: z.string().min(1, "Name on card is required"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format"),
  cvv: z.string().regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
});

export type ShippingFormData = z.infer<typeof shippingSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
```

- [ ] **Step 2: Commit**

```bash
git add src/features/checkout/schemas.ts
git commit -m "feat: add checkout Zod schemas for shipping and payment validation"
```

---

### Task 24: Checkout Components & Pages

**Files:**
- Create: `src/features/checkout/components/CheckoutStepper.tsx`
- Create: `src/features/checkout/components/ShippingForm.tsx`
- Create: `src/features/checkout/components/PaymentForm.tsx`
- Create: `src/features/checkout/components/OrderReview.tsx`
- Create: `src/features/checkout/components/OrderConfirmation.tsx`
- Create: `src/app/checkout/layout.tsx`
- Create: `src/app/checkout/shipping/page.tsx`
- Create: `src/app/checkout/payment/page.tsx`
- Create: `src/app/checkout/review/page.tsx`
- Create: `src/app/checkout/confirmation/page.tsx`

- [ ] **Step 1: Create CheckoutStepper**

Horizontal progress indicator: 3 steps (Shipping → Payment → Review). Each step: circle with step number (or checkmark if completed), label below, connecting line between steps. Active step: sage-600 fill. Completed: sage-600 with checkmark. Upcoming: cream-200. Uses `usePathname()` to determine current step. Clicking a completed step navigates back to it.

- [ ] **Step 2: Create ShippingForm using React Hook Form**

```tsx
// Pattern for each form:
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingSchema, type ShippingFormData } from "../../schemas";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function ShippingForm({ onNext }: { onNext: (data: ShippingFormData) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<ShippingFormData>({
    resolver: zodResolver(shippingSchema),
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="grid gap-6">
      <div className="grid grid-cols-2 gap-4">
        <Input label="First Name" error={errors.firstName?.message} {...register("firstName")} />
        <Input label="Last Name" error={errors.lastName?.message} {...register("lastName")} />
      </div>
      <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
      <Input label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} />
      <Input label="Address" error={errors.address?.message} {...register("address")} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Input label="City" className="sm:col-span-2" error={errors.city?.message} {...register("city")} />
        <Input label="State" error={errors.state?.message} {...register("state")} />
        <Input label="ZIP" error={errors.zip?.message} {...register("zip")} />
      </div>
      <div className="flex justify-end">
        <Button type="submit" size="lg">Continue to Payment</Button>
      </div>
    </form>
  );
}
```

PaymentForm follows same pattern with card number (masked input), expiry, CVV fields. OrderReview shows cart items, shipping address summary, payment method summary (last 4 digits), and totals. OrderConfirmation shows success animation, order number, and "Continue Shopping" link.

- [ ] **Step 3: Create checkout layout with stepper**

```tsx
// src/app/checkout/layout.tsx
"use client";
import { CheckoutStepper } from "@/features/checkout/components/CheckoutStepper";
import { CartSummary } from "@/features/cart/components/CartSummary";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page section-spacing">
      <CheckoutStepper />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>{children}</div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <CartSummary showDetails />
        </aside>
      </div>
    </div>
  );
}
```

Each step page renders the appropriate form component. State flows forward through search params or a small checkout Zustand slice (`useCheckoutStore` with shipping/payment data).

- [ ] **Step 4: Create useCheckoutStore**

A simple Zustand store (not persisted) that holds `shippingData`, `paymentData`, and `currentStep`. Cleared on order confirmation.

```bash
git add src/features/checkout/ src/app/checkout/
git commit -m "feat: build checkout flow — stepper, shipping/payment/review forms, confirmation"
```

---

### Task 25: Auth Pages — Login & Register

**Files:**
- Create: `src/features/auth/components/LoginForm.tsx`
- Create: `src/features/auth/components/RegisterForm.tsx`
- Create: `src/app/auth/login/page.tsx`
- Create: `src/app/auth/register/page.tsx`

- [ ] **Step 1: Create LoginForm and RegisterForm**

Both use React Hook Form + Zod schemas (email + password for login; firstName, lastName, email, password, confirmPassword for register). Login form has "Remember me" checkbox, "Forgot password?" link. Register form has "I agree to the Terms & Privacy Policy" checkbox. Both show mock success (no real auth) — on submit, show a toast "Signed in as [email]" and redirect to `/account`. Error state: "Invalid email or password" shown after a brief delay.

- [ ] **Step 2: Create auth pages**

Centered card layout with brand logo at top. Left side (desktop): botanical image. Right side: form. Toggle link between login/register. Metadata: "Sign In | Aura Skincare" / "Create Account | Aura Skincare".

```bash
git add src/features/auth/ src/app/auth/
git commit -m "feat: add auth pages — login and register with form validation"
```

---

### Task 26: Account & Orders Pages

**Files:**
- Create: `src/features/account/components/AccountTabs.tsx`
- Create: `src/features/account/components/OrderHistory.tsx`
- Create: `src/features/account/components/ProfileForm.tsx`
- Create: `src/app/account/page.tsx`
- Create: `src/app/account/orders/page.tsx`

- [ ] **Step 1: Create Account page with tabs**

Tabbed layout: Profile (editable name, email, addresses), Orders (OrderHistory component), Settings (theme toggle, email preferences). Profile shows mock user data. OrderHistory renders `mockOrders` from data, each as an expandable card showing items, status badge (processing/shipped/delivered), date, total, and tracking number.

- [ ] **Step 2: Create Orders page**

Dedicated page at `/account/orders` showing full order history with more detail. Each order card expands to show line items. Status timeline: Processing → Shipped → Delivered (with checkmarks for completed steps).

```bash
git add src/features/account/ src/app/account/
git commit -m "feat: add account and orders pages with mock data"
```

---

### Task 27: 404 Page

**Files:**
- Create: `src/app/not-found.tsx`

- [ ] **Step 1: Create polished 404 page**

Centered layout with large "404" in Playfair Display, illustration (a wilted leaf with a droplet — using Lucide icons composed together), "Page Not Found" heading, "The page you're looking for has moved or doesn't exist." subtext, and two CTAs: "Back to Home" (primary), "Shop All" (secondary).

```bash
git add src/app/not-found.tsx
git commit -m "feat: add polished 404 page"
```

---

### Task 28: Tests — Vitest Unit & Component Tests (7 files)

**Files:**
- Create: `__tests__/cart-store.test.ts`
- Create: `__tests__/wishlist-store.test.ts`
- Create: `__tests__/validation.test.ts`
- Create: `__tests__/product-filters.test.ts`
- Create: `__tests__/utils.test.ts`
- Create: `__tests__/product-card.test.tsx`
- Modify: `vitest.config.ts`, `package.json` (add test script)

- [ ] **Step 1: Configure Vitest**

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./__tests__/setup.ts"],
    globals: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

Create `__tests__/setup.ts`:
```typescript
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 2: Write cart store tests (5 test cases)**

Test: addItem creates new cart entry, addItem increments quantity for same product+size, removeItem removes entry, updateQuantity with 0 removes item, clearCart empties all items, cart totals compute correctly.

- [ ] **Step 3: Write wishlist store tests (4 test cases)**

Test: addItem adds product ID, toggleItem removes if exists / adds if not, isWishlisted returns correct boolean, clearAll empties the list.

- [ ] **Step 4: Write validation tests (6 test cases)**

Test shipping schema: valid data passes, missing firstName fails, invalid email fails, short zip fails. Test payment schema: valid 16-digit card passes, letters in card number fails, bad expiry format fails, short CVV fails.

- [ ] **Step 5: Write product filters test (5 test cases)**

Test: `getProducts({ category: "serums" })` returns 4 serums, search "vitamin" returns 1 result, sortBy "price-asc" returns correct order, minPrice 50 filters correctly, combined filters work.

- [ ] **Step 6: Write utils test (4 test cases)**

Test: `formatPrice(36)` returns "$36.00", `calculateCartSummary` computes correct totals, `cn("px-4", "py-2")` merges classes, `truncate` truncates long text.

- [ ] **Step 7: Write ProductCard component test (3 test cases)**

Test: renders product name and price, clicking "Add to Cart" triggers cart store, wishlist heart toggles on click.

```bash
git add __tests__/ vitest.config.ts
git commit -m "test: add Vitest unit and component tests — 7 test files, 27+ test cases"
```

---

### Task 29: Playwright E2E Tests

**Files:**
- Create: `e2e/checkout-flow.spec.ts`
- Create: `e2e/search-filter.spec.ts`
- Modify: `playwright.config.ts`

- [ ] **Step 1: Configure Playwright**

```typescript
// playwright.config.ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: 1,
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
  },
});
```

- [ ] **Step 2: Write checkout E2E test**

Flow: Navigate to home → click first product → select size → add to cart → cart drawer opens → click "Checkout" → fill shipping form → continue → fill payment form → continue → review order → place order → see confirmation.

- [ ] **Step 3: Write search & filter E2E test**

Flow: Navigate to /products → type "vitamin" in search → verify 1 result shown → clear search → click "Serums" category filter → verify 4 products shown → change sort to "Price: Low-High" → verify first product is cheapest serum.

```bash
git add e2e/ playwright.config.ts
git commit -m "test: add Playwright E2E tests — checkout flow and search/filter"
```

---

### Task 30: ESLint, Prettier, and GitHub Actions CI

**Files:**
- Create: `.prettierrc`
- Create: `.github/workflows/ci.yml`
- Modify: `.eslintrc.json` (if needed)

- [ ] **Step 1: Configure Prettier**

```json
// .prettierrc
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

- [ ] **Step 2: Create GitHub Actions CI workflow**

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "npm"
      - run: npm ci
      - run: npm run lint
      - run: npx prettier --check .
      - run: npm run test -- --run
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
```

- [ ] **Step 3: Add scripts to package.json**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest",
    "test:e2e": "playwright test",
    "format": "prettier --write ."
  }
}
```

```bash
git add .prettierrc .github/ .eslintrc.json package.json
git commit -m "ci: add ESLint, Prettier config, GitHub Actions CI workflow"
```

---

### Task 31: README & Final Polish

**Files:**
- Create: `README.md`
- Verify: all pages render, all interactions work, dark mode works, responsive works

- [ ] **Step 1: Write comprehensive README**

```markdown
# Aura — Botanical Skincare E-Commerce

A portfolio-grade e-commerce storefront for a premium skincare brand. Built to demonstrate production-quality front-end engineering.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS with custom design tokens (Soft Botanical theme)
- **State:** Zustand with localStorage persistence (cart + wishlist)
- **Server State:** TanStack Query v5
- **Forms:** React Hook Form + Zod
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library + Playwright
- **CI/CD:** GitHub Actions

## Getting Started
\`\`\`bash
npm install
npm run dev
# Open http://localhost:3000
\`\`\`

## Architecture
- **Feature-based organization:** src/features/<domain>/components/, hooks/, store.ts
- **3-layer component hierarchy:** UI primitives (12) → Composed components (9+) → Pages (11 routes)
- **RSC-first:** Product pages render server-side for SEO; interactive pieces hydrate client-side
- **Mock API layer:** Async functions with simulated delay, consumed via TanStack Query

## Features
- 16 realistic skincare products across 4 categories
- Product listing with search, category filters, sorting, pagination
- Product detail with image gallery, size variants, reviews, related products
- Cart drawer with quantity management, persistent to localStorage
- Wishlist with persistence
- 3-step checkout wizard with Zod-validated forms
- Auth pages (login/register) with polished mock UI
- Account area with order history
- Responsive (mobile/tablet/desktop)
- Dark mode with persisted preference
- Accessible: semantic HTML, keyboard nav, focus management, ARIA
- Skeleton loaders, empty states, error states, toast notifications

## Testing
\`\`\`bash
npm run test          # Vitest unit + component tests
npm run test:e2e      # Playwright E2E tests
\`\`\`

## Design
Soft Botanical — sage greens, warm creams, earth tones. Typography: Inter (body) + Playfair Display (headings). Inspired by premium skincare brands like Aesop and Rituals.
```

- [ ] **Step 2: Final polish pass**

Manual verification checklist:
- [ ] `npm run dev` starts without errors
- [ ] All 11 routes render (home, /products, /products/[id], /checkout/**, /wishlist, /account, /account/orders, /auth/login, /auth/register, /not-found)
- [ ] Cart: add, update quantity, remove, empty state
- [ ] Wishlist: toggle, persistence, wishlist page
- [ ] Checkout: 3-step flow with validation errors displayed
- [ ] Search: debounced, filters products
- [ ] Filters: category pills, sort dropdown
- [ ] Dark mode: toggle works, all components respond
- [ ] Mobile: hamburger menu, stacked layouts, swipeable cart
- [ ] Keyboard: Tab navigation, Escape closes modals/drawers
- [ ] `npm run build` completes without errors
- [ ] `npm run test` all pass
- [ ] `npm run lint` no errors

```bash
git add README.md
git commit -m "docs: add README with setup instructions, architecture overview, and feature list"
```

---

### Task 32: Final Commit & Project Ready

- [ ] **Step 1: Run full verification**

```bash
cd /Users/zahrarahmani/Desktop/E-Commerce
npm run build    # Verify production build succeeds
npm run test     # Verify all tests pass
npm run lint     # Verify no lint errors
```

- [ ] **Step 2: Final commit**

```bash
git add -A
git commit -m "chore: final polish, verification, and project completion"
```

---

## Execution Summary

**Total tasks:** 32
**Total files created:** ~60+
**Pages built:** 11 routes (Home, Products, Product Detail, Cart Drawer, Checkout × 4, Wishlist, Account, Orders, Login, Register, 404)
**Components:** 12 primitives + 25+ composed
**Tests:** 7 test files (~30 test cases) + 2 E2E specs
**CI/CD:** GitHub Actions workflow with lint, format check, unit tests, E2E tests
