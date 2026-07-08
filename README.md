# Terminal Goods — WhatsApp Catalog

> _"Computer hardware, in one catalog."_

A retro-industrial, statically-rendered **product catalog + shopping cart** for a workspace-hardware store. Instead of a traditional e-commerce checkout, Terminal Goods generates a **pre-filled WhatsApp message** containing the full order summary and routes the buyer straight to the merchant's fulfillment line via a `wa.me` deep link.

🌐 **Live Site:** [https://p2-seven-eta.vercel.app/](https://p2-seven-eta.vercel.app/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Purpose & Goals](#-purpose--goals)
- [Key Features](#-key-features)
- [Application Map](#-application-map)
- [How the WhatsApp Checkout Works](#-how-the-whatsapp-checkout-works)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Design System](#-design-system)
- [Data Schema](#-data-schema)
- [Pricing & Tax Rules](#-pricing--tax-rules)
- [State Management](#-state-management)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Adding or Editing Products](#-adding-or-editing-products)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Accessibility](#-accessibility)
- [License](#-license)

---

## 🏠 Overview

**Terminal Goods** is the second project in the [Freelance Portfolio](..). It is a focused, mobile-first storefront aimed at small hardware sellers who would rather close orders in **WhatsApp** than wire up a payments provider.

The site is:

- **Static-first** — built as a Next.js 15 App Router project with no database, no API, and no server runtime required at request time. Drop it on any CDN and it just works.
- **Backend-less** — products live in a single JSON file ([`src/data/products.json`](project-2-wa-catalog/src/data/products.json:1)); cart state is persisted to `localStorage` via Zustand.
- **Checkout-less** — the "Buy" button is replaced by a single **"Order via WhatsApp"** action that opens `wa.me/<phone>?text=<encoded order>` in a new tab.
- **Brand-forward** — a custom retro-industrial design system (mono labels, capsule buttons, CRT scanlines, paper/coal palette) inspired by **rig.ai**.

It ships with **three product categories** (Keyboards, Audio, Desk Gear), a fully searchable product grid, a slide-in cart drawer, an item details modal, and a help-desk page with a contact form that *also* posts to WhatsApp.

---

## 🎯 Purpose & Goals

| Goal | How the App Achieves It |
| --- | --- |
| **Skip the e-commerce tax** | No payments provider, no PCI scope, no shipping API — order details are typed by hand into WhatsApp instead. |
| **Sell with personality** | Bold monochrome hero, mono-uppercase labels, hand-feel product photography sourced from Unsplash. |
| **Lower cart abandonment** | One CTA per page: **"Order via WhatsApp"**. The cart sheet opens directly to a fully pre-formatted order message. |
| **Mobile-first buying** | The header CTA, the product card, and the cart sheet all lead to a tap-to-open WhatsApp chat — no forms, no login. |
| **Zero backend ops** | Edit `products.json`, commit, push — Vercel rebuilds and serves. |

---

## ✨ Key Features

-  **Curated catalog** with 12+ hand-picked mechanical keyboards, audio gear, and desk peripherals ([`products.json`](project-2-wa-catalog/src/data/products.json:1)).
-  **Full-text search** across product name, description, category, and features ([`SearchBar.tsx`](project-2-wa-catalog/src/components/catalog/SearchBar.tsx:1)).
-  **Category filtering** with count badges and active-state pills ([`CategoryFilter.tsx`](project-2-wa-catalog/src/components/catalog/CategoryFilter.tsx:1)).
-  **Product details modal** with feature bullets and add-to-cart ([`ProductDetailsModal.tsx`](project-2-wa-catalog/src/components/catalog/ProductDetailsModal.tsx:1)).
-  **Slide-in cart drawer** with quantity controls, remove, clear, and live totals ([`CartSheet.tsx`](project-2-wa-catalog/src/components/cart/CartSheet.tsx:14)).
-  **Live cart summary** — subtotal, tax, shipping (with free-shipping threshold), and total ([`CartSummary.tsx`](project-2-wa-catalog/src/components/cart/CartSummary.tsx:1)).
-  **WhatsApp deep-link checkout** — `buildWaUrl()` produces a fully encoded order message and opens `wa.me/<phone>` ([`whatsapp.ts`](project-2-wa-catalog/src/lib/whatsapp.ts:11)).
-  **Help desk / Support page** with FAQ accordion, contact channels, and a contact form that posts to WhatsApp ([`support/page.tsx`](project-2-wa-catalog/src/app/support/page.tsx:69)).
- 🪄 **Reveal-on-scroll animations** via shared `Reveal` wrapper and `useReveal` hook.
-  **Persistent cart** — Zustand `persist` middleware writes to `localStorage` under the `p2-cart-v1` key ([`cart.store.ts`](project-2-wa-catalog/src/store/cart.store.ts:13)).
-  **Custom design system** — capsule buttons, pill badges, CRT scanlines, paper/coal palette, all in [`globals.css`](project-2-wa-catalog/src/app/globals.css:1).

---

## 🗺 Application Map

| Route | File | Purpose |
| --- | --- | --- |
| `/` | [`src/app/page.tsx`](project-2-wa-catalog/src/app/page.tsx:22) | Hero + 3 featured products + benefit strip + category filter + search + product grid + featured categories + CTA banner. |
| `/support` | [`src/app/support/page.tsx`](project-2-wa-catalog/src/app/support/page.tsx:69) | Hero, 3 contact channels, FAQ accordion, contact form (posts to WhatsApp). |

**Layout shell**

- [`src/app/layout.tsx`](project-2-wa-catalog/src/app/layout.tsx:1) — root layout with `<Header />` + `<main>` + `<Footer />`, sets the `lang="en"` and the body palette.
- [`src/components/layout/Header.tsx`](project-2-wa-catalog/src/components/layout/Header.tsx:1) — fixed pill nav with logo, route links, search shortcut, and an animated cart button that mounts the `CartSheet`.
- [`src/components/layout/Footer.tsx`](project-2-wa-catalog/src/components/layout/Footer.tsx:1) — site map, contact info, and social links.
- [`src/components/layout/Reveal.tsx`](project-2-wa-catalog/src/components/layout/Reveal.tsx:1) + [`useReveal.ts`](project-2-wa-catalog/src/lib/useReveal.ts:1) — IntersectionObserver-based reveal animation wrapper.

---

## 💬 How the WhatsApp Checkout Works

The flow intentionally replaces a payments gateway with a direct conversation.

### 1. Customer adds items

Each `ProductCard` and the `ProductDetailsModal` call `useCartStore().addItem(product)`. The store:

- Looks up an existing line by `product.id`.
- Bumps the quantity if found, otherwise pushes a `{ product, quantity: 1 }` entry.
- Persists the updated `items` array to `localStorage`.

### 2. Customer opens the cart sheet

Tapping the cart icon mounts the [`CartSheet`](project-2-wa-catalog/src/components/cart/CartSheet.tsx:14) — a right-edge drawer with:

- `Escape` key + backdrop click to close.
- `body` scroll lock while open.
- Per-line quantity steppers and remove buttons.
- A live `CartSummary` with subtotal, tax, shipping, and total.

### 3. "Order via WhatsApp" builds the message

Clicking the primary CTA inside the sheet calls [`buildWaUrl(items)`](project-2-wa-catalog/src/lib/whatsapp.ts:11), which:

1. Computes subtotal, tax, shipping, and total.
2. Builds a plain-text message like:

   ```
   Hello! I would like to place an order from TERMINAL GOODS:

   • 2 × Matrix Lab CyberBoard R3 — $798.00
   • 1 × Vega Low-Profile 75 — $159.00

   Subtotal: $957.00
   Tax (8%): $76.56
   Shipping: FREE
   Total: $1,033.56

   Please confirm availability and sharing details for payment. Thanks!
   ```

3. Strips non-digits from `shopConfig.phone`, `encodeURIComponent`s the body, and returns:

   ```
   https://wa.me/15550100000?text=<encoded message>
   ```

The CTA opens this URL in a new tab. If WhatsApp Web / the app is installed, the chat opens with the message pre-typed and addressed to the merchant.

### 4. Fulfillment continues in WhatsApp

The merchant confirms availability, collects payment details, and ships — all in the existing chat thread, with no extra tooling required.

---

## 🛠 Tech Stack

| Layer | Technology | Notes |
| --- | --- | --- |
| **Framework** | [Next.js 15.3](https://nextjs.org) (App Router) | Static rendering, no server runtime needed. |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) | Strict mode. |
| **UI** | [React 19](https://react.dev) | Client components for any stateful UI (`"use client"`). |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) + custom CSS variables | Custom utility classes (`btn-capsule`, `pill-badge`, `sn-bg`) in [`globals.css`](project-2-wa-catalog/src/app/globals.css:1). |
| **State** | [Zustand 5](https://zustand-demo.pmnd.rs) with `persist` middleware | Cart store survives reloads via `localStorage`. |
| **Icons** | [lucide-react](https://lucide.dev) | Tree-shakeable SVG icons. |
| **Utilities** | `clsx`, `tailwind-merge`, `class-variance-authority` | `cn()` helper. |
| **Data** | Static JSON | [`src/data/products.json`](project-2-wa-catalog/src/data/products.json:1) is the source of truth. |
| **Linting** | ESLint (Next.js config) | Default `next lint`. |
| **Deployment** | [Vercel](https://vercel.com) | Zero-config Next.js hosting, edge CDN. |

---

## 📂 Project Structure

```
project-2-wa-catalog/
├── public/                         # (default Next.js scaffold — empty in use)
├── src/
│   ├── app/
│   │   ├── globals.css             # Tailwind v4 + design tokens + custom utilities
│   │   ├── layout.tsx              # Root layout: <Header/>, <main>, <Footer/>
│   │   ├── page.tsx                # Catalog page (hero, filters, grid, CTA)
│   │   └── support/
│   │       └── page.tsx            # Help-desk page (FAQ + WhatsApp contact form)
│   ├── components/
│   │   ├── cart/
│   │   │   ├── CartItemRow.tsx     # Per-line row with qty stepper
│   │   │   ├── CartSheet.tsx       # Slide-in drawer + backdrop + ESC handler
│   │   │   └── CartSummary.tsx     # Subtotal/tax/shipping/total
│   │   ├── catalog/
│   │   │   ├── CategoryFilter.tsx  # Horizontal pill list
│   │   │   ├── ProductCard.tsx     # Grid card
│   │   │   ├── ProductDetailsModal.tsx
│   │   │   ├── ProductGrid.tsx     # Responsive grid wrapper
│   │   │   └── SearchBar.tsx       # Debounced-free text input
│   │   └── layout/
│   │       ├── Footer.tsx
│   │       ├── Header.tsx
│   │       └── Reveal.tsx          # IntersectionObserver wrapper
│   ├── config/
│   │   └── shop.ts                 # Phone, currency, tax, shipping config
│   ├── data/
│   │   └── products.json           # Source of truth product list
│   ├── lib/
│   │   ├── pricing.ts              # Subtotal, tax, shipping, total, formatter
│   │   ├── useReveal.ts            # Hook used by the Reveal component
│   │   └── whatsapp.ts             # buildWaUrl() — the magic
│   ├── store/
│   │   └── cart.store.ts           # Zustand cart with persist middleware
│   └── types/
│       └── product.ts              # Product + CartItem types
├── package.json
├── postcss.config.mjs
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## 🎨 Design System

A retro-industrial, high-contrast system anchored on a **paper/coal** palette. All design tokens live as CSS custom properties in [`globals.css`](project-2-wa-catalog/src/app/globals.css:1).

| Token | Default | Usage |
| --- | --- | --- |
| `--color-paper` | `#F2F1EE` (warm off-white) | Page background. |
| `--color-coal` | `#0E0E10` (near-black) | Hero, header, footer, dark sections. |
| `--color-coal-dim` | `#16171A` | Dark accents. |
| `--color-ink` | `#0E0E10` | Primary text on light surfaces. |
| `--color-line` | `#E2E1DD` | Hairline borders. |
| `--color-muted` | `#73737A` | Secondary text. |
| `--color-accent` | `#C9F03A` (electric lime) | Active category, CTA, highlight. |

**Custom utility classes**

| Class | Purpose |
| --- | --- |
| `btn-capsule` | Pill-shaped button base. |
| `btn-paper` / `btn-coal` / `btn-translucent` / `btn-accent` | Variants on the capsule button. |
| `pill-badge` / `pill-badge-dark` | Category + status pills. |
| `sn-bg` / `sn-noise` / `sn-grid` / `sn-glow-*` | Subtle ambient background layers (CRT scanlines, dot grid, soft glows). |
| `sheet-overlay` / `sheet-content` | Right-edge cart drawer + scrim. |
| `reveal-on-scroll` / `.revealed` | IntersectionObserver animation hooks. |

**Typography** — system font stack with monospace fallbacks for labels and category codes; `font-sans` for body.

**Visual motifs** — uppercase tracked labels, capsule buttons, 1-pixel hairlines, dot indicators for active states, and a faux-CRT scanline overlay applied via `sn-noise` / `sn-grid`.

---

## 🗃 Data Schema

### `Product` ([`src/types/product.ts`](project-2-wa-catalog/src/types/product.ts:1))

```ts
export interface Product {
  id: string;             // unique slug, e.g. "cyberboard-r3"
  name: string;           // display name
  description: string;    // 1–2 sentences for the card
  price: number;          // in shopConfig.currency.code, integer dollars
  image: string;          // absolute URL (currently Unsplash CDN)
  category: string;       // "keyboards" | "audio" | "desk-gear" | ...
  inStock: boolean;       // toggles disabled state on the card
  features?: string[];    // bullet points shown in the details modal
}
```

### `CartItem`

```ts
export interface CartItem {
  product: Product;
  quantity: number;
}
```

Products are typed as `Product[]` via a direct `import productsData from "@/data/products.json"`.

---

## 💵 Pricing & Tax Rules

All pricing logic is centralized in [`src/lib/pricing.ts`](project-2-wa-catalog/src/lib/pricing.ts:1) and reads from [`shopConfig`](project-2-wa-catalog/src/config/shop.ts:1):

| Function | Behavior |
| --- | --- |
| `calculateSubtotal(items)` | `Σ price × quantity` across all lines. |
| `calculateTax(subtotal)` | `Math.round(subtotal * taxRate * 100) / 100`. Default tax rate: **8%** (override in `shopConfig.taxRate`). |
| `calculateShipping(subtotal)` | `$0` if the cart is empty **or** `subtotal ≥ freeShippingThreshold` (default `$150`). Otherwise a flat fee (`shippingCharge`, default `$12`). |
| `calculateTotal(subtotal, tax, shipping)` | `subtotal + tax + shipping`, rounded to 2 decimals. |
| `formatPrice(amount)` | `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })`. Currency is driven by `shopConfig.currency.code`. |

> **Currency note** — the default config uses USD. To accept EUR, GBP, or INR, change `shopConfig.currency.code` (and `symbol` if you also want to override the symbol). All calculations are currency-agnostic.

---

## 🧠 State Management

The cart store is defined in [`src/store/cart.store.ts`](project-2-wa-catalog/src/store/cart.store.ts:13):

```ts
interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}
```

- **Persistence** — `persist` middleware with `localStorage` under the key `p2-cart-v1`. Cart survives page reloads and is restored on the next visit.
- **Quantity semantics** — `updateQuantity(id, 0)` (or any `quantity ≤ 0`) removes the line entirely.
- **Idempotency** — `addItem` is de-duplicated by `product.id` and bumps the existing quantity rather than appending a new line.
- **Header reactivity** — the header's cart-count badge is a derived selector (`items.reduce((sum, i) => sum + i.quantity, 0)`) and updates instantly on every store change.

There is no other global state. Filters, search queries, and selected products are kept as `useState` in the page component.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended)
- **npm 9+** (or yarn / pnpm / bun)

### 1. Install

```bash
cd project-2-wa-catalog
npm install
```

### 2. Configure (optional)

Edit [`src/config/shop.ts`](project-2-wa-catalog/src/config/shop.ts:1) to set your real WhatsApp phone number, currency, tax rate, and shipping rules. **Without this change, the demo phone number (`+1 (555) 010-0000`) is used.**

### 3. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for Production

```bash
npm run build
npm run start
```

The output is a standard Next.js `.next/` build — drop it behind any Node host or `next start` instance.

---

## ⚙️ Configuration

All merchant-tunable values live in a **single file**: [`src/config/shop.ts`](project-2-wa-catalog/src/config/shop.ts:1).

```ts
export const shopConfig = {
  name: "TERMINAL GOODS",
  phone: "+1 (555) 010-0000",        // WhatsApp destination
  displayPhone: "+1 (555) 010-0000", // Human-readable number
  currency: {
    code: "USD",                     // ISO 4217
    symbol: "$",
  },
  taxRate: 0.08,                     // 8%
  shippingCharge: 12,                // flat fee under threshold
  freeShippingThreshold: 150,        // free shipping above this
};
```

| Field | Used by | Notes |
| --- | --- | --- |
| `name` | Order message, support page hero, footer | Brand name. |
| `phone` | `buildWaUrl`, support form | Non-digit chars are stripped automatically. Use E.164 format (e.g. `+15550100000`). |
| `displayPhone` | Header, footer, support page | Shown to humans. |
| `currency.code` | `Intl.NumberFormat` in `formatPrice` | Switch to `EUR`, `GBP`, `INR`, etc. |
| `taxRate` | `calculateTax` | Fraction (0.08 = 8%). |
| `shippingCharge` | `calculateShipping` | Flat fee when below threshold. |
| `freeShippingThreshold` | `calculateShipping`, hero pill, support FAQ | Disable free shipping by setting it to `Infinity`. |

---

## 🧾 Adding or Editing Products

1. Open [`src/data/products.json`](project-2-wa-catalog/src/data/products.json:1).
2. Add (or modify) an entry. The shape is:

   ```json
   {
     "id": "your-slug",
     "name": "Display Name",
     "description": "1–2 sentence pitch used on the card and in the details modal.",
     "price": 199,
     "image": "https://images.unsplash.com/...?w=1200",
     "category": "keyboards",
     "inStock": true,
     "features": ["Feature 1", "Feature 2"]
   }
   ```

3. Save the file. The dev server hot-reloads; the production build picks it up on the next `next build`.
4. (Optional) Add the new category to the `categoryMeta` map in [`page.tsx`](project-2-wa-catalog/src/app/page.tsx:45) so the featured-categories card and the filter pills pick it up.

> **Category identifiers** in the current dataset are `keyboards`, `audio`, and `desk-gear`. Add new identifiers (e.g. `cables`, `lighting`) and add a matching entry in `categoryMeta`.

---

## 📜 Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Local dev server with HMR on port 3000. |
| `build` | `next build` | Production-optimized build to `.next/`. |
| `start` | `next start` | Serve the production build. |
| `lint` | `next lint` | Run ESLint with the Next.js config. |

---

## ☁️ Deployment

The project is configured for **Vercel** and is currently live at [https://p2-seven-eta.vercel.app/](https://p2-seven-eta.vercel.app/).

### One-Click Deploy

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Deploy. No environment variables are required — the app has no secrets.

### Other Hosts

The project is a standard Next.js 15 App Router app with **no server-side state**, so it can also be deployed to:

- **Netlify** — set build command to `next build`, publish `.next/`.
- **Cloudflare Pages** — use the `@cloudflare/next-on-pages` adapter.
- **Static export** — for pure-static hosting, add `output: "export"` to `next.config.ts` and run `next build`. Output will be in `out/`.

---

## ♿ Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`).
- The cart sheet uses `role="dialog"`, `aria-modal="true"`, and `aria-labelledby="cart-title"`, with an `aria-label="Close cart"` button and `Escape`-key support ([`CartSheet.tsx`](project-2-wa-catalog/src/components/cart/CartSheet.tsx:14)).
- All interactive controls are real `<button>` or `<a>` elements (no clickable divs).
- The hero, footer, and feature blocks all meet WCAG AA contrast (white on coal, coal on paper, lime accent on coal).
- The product grid is fully keyboard-navigable; focus rings are preserved on capsule buttons.

---

## 📄 License

This project is provided as a **portfolio / starter template**. The fictional brand "Terminal Goods", the bundled product names, and the placeholder phone number (`+1 (555) 010-0000`) are placeholders. Reuse the architecture freely for any catalog → WhatsApp storefront.

---

_Built with Next.js 15, React 19, Zustand, Tailwind CSS v4, and lucide-react._
