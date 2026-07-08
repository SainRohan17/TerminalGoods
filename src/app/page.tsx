"use client";

import { useState } from "react";
import { SearchBar } from "@/components/catalog/SearchBar";
import { CategoryFilter } from "@/components/catalog/CategoryFilter";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { ProductDetailsModal } from "@/components/catalog/ProductDetailsModal";
import { Reveal } from "@/components/layout/Reveal";
import productsData from "@/data/products.json";
import { Product } from "@/types/product";
import { shopConfig } from "@/config/shop";
import { formatPrice } from "@/lib/pricing";
import {
  ArrowRight,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products = productsData as Product[];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      (product.features &&
        product.features.some((feat) => feat.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  const categoryMeta: Record<string, { label: string; blurb: string }> = {
    keyboards: { label: "Keyboards", blurb: "Tactile interfaces" },
    audio: { label: "Audio", blurb: "Reference monitoring" },
    "desk-gear": { label: "Desk Gear", blurb: "Peripherals & power" },
  };

  const featuredCategories = Object.entries(categoryMeta).map(([id, meta]) => ({
    id,
    ...meta,
    count: products.filter((p) => p.category === id).length,
  }));

  const inStockCount = products.filter((p) => p.inStock).length;
  const lowestPrice = Math.min(...products.map((p) => p.price));

  return (
    <>
      <Reveal className="relative w-full text-white">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-[var(--color-coal)]">
          <div className="absolute -top-24 -right-24 w-[55%] h-[55%] bg-[radial-gradient(rgba(255,255,255,0.06)_0%,_transparent_70%)] pointer-events-none"></div>
          <div className="absolute -bottom-32 -left-20 w-[45%] h-[45%] bg-[radial-gradient(rgba(255,255,255,0.04)_0%,_transparent_70%)] pointer-events-none"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-0">
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-16 min-h-[60vh]">
              <div className="py-6 lg:py-12">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em] text-balance">
                  <span className="text-white/55">Computer hardware,</span>
                  <br />
                  <span className="text-white">in one catalog.</span>
                </h1>
                <p className="mt-6 max-w-[46ch] text-sm sm:text-base font-medium leading-[1.6] text-white/70">
                  A curated list of <span className="text-white">workspace hardware</span> —
                  mechanical keyboards, audio gear, and desk peripherals — confirmed via a {
                    " "}
                  <span className="text-white">WhatsApp checkout link</span>, routed
                  directly to fulfillment.
                </p>

                <div className="mt-8 flex flex-wrap gap-3 items-center">
                  <a
                    href="#catalog"
                    className="btn-capsule btn-paper text-xs font-semibold py-2.5 px-6 cursor-pointer inline-flex items-center gap-2"
                  >
                    Browse Hardware
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/support"
                    className="btn-capsule btn-translucent text-xs font-semibold py-2.5 px-6 cursor-pointer inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Help Desk
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 select-none">
                <div>
                  <div className="text-2xl font-semibold tracking-tight">
                    {products.length}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mt-1">
                    Hardware Items
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight">
                    {inStockCount}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mt-1">
                    In Stock Now
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight">
                    {formatPrice(lowestPrice)}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mt-1">
                    Starting From
                  </div>
                </div>
              </div>
            </div>

            <div className="relative bg-[var(--color-coal-dim)] border-t lg:border-t-0 lg:border-l border-white/5 p-8 sm:p-12 flex flex-col justify-center gap-6 min-h-[40vh]">
              <span className="text-[10px] font-mono tracking-[0.25em] text-white/40 uppercase">
                Featured Hardware
              </span>
              <div className="space-y-5">
                {products.slice(0, 3).map((p, idx) => (
                  <a
                    key={p.id}
                    href="#catalog"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedCategory("all");
                      setSearchQuery(p.name);
                      setSelectedProduct(p);
                      requestAnimationFrame(() => {
                        document
                          .getElementById("catalog")
                          ?.scrollIntoView({ behavior: "smooth" });
                      });
                    }}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.06] p-4 transition-all cursor-pointer"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 shrink-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                        {String(idx + 1).padStart(2, "0")} · {p.category}
                      </div>
                      <div className="text-sm font-semibold text-white truncate group-hover:text-white">
                        {p.name}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-white">
                        {formatPrice(p.price)}
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-white/40 ml-auto mt-1 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 select-none pt-2 border-t border-white/5">
                <span className="pill-badge pill-badge-dark">
                  Free shipping above {formatPrice(shopConfig.freeShippingThreshold)}
                </span>
                <span className="pill-badge pill-badge-dark">
                  Fulfillment in 24–48 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto w-full max-w-[1280px] pt-20 space-y-20">
        <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Truck,
              title: "Fast Dispatch",
              text: "Ships in 24–48 hours",
            },
            {
              icon: ShieldCheck,
              title: "Local Warranty",
              text: "Backed on every unit",
            },
            {
              icon: PackageCheck,
              title: "Secure Checkout",
              text: "Confirmed via WhatsApp",
            },
            {
              icon: Zap,
              title: "No Accounts",
              text: "Order in seconds",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-2xl border border-[var(--color-line)] bg-white p-4"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-paper-dim)] shrink-0">
                <item.icon className="w-4 h-4 text-[var(--color-ink)]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--color-ink)] truncate">
                  {item.title}
                </div>
                <div className="text-[11px] text-[var(--color-ink-muted)] truncate">
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--color-ink)]">
                Shop by Category
              </h2>
              <p className="mt-2 max-w-[46ch] text-xs sm:text-sm leading-[1.5] text-[var(--color-ink-muted)]">
                Three curated lanes of computer hardware — pick a direction and start building.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSearchQuery("");
                  requestAnimationFrame(() => {
                    document
                      .getElementById("catalog")
                      ?.scrollIntoView({ behavior: "smooth" });
                  });
                }}
                className="group text-left rounded-[24px] border border-[var(--color-line)] bg-white hover:border-neutral-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.03)] transition-all duration-300 p-6 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-ink-faint)]">
                    {cat.count} items
                  </span>
                  <ArrowRight className="w-4 h-4 text-[var(--color-ink-faint)] group-hover:text-[var(--color-ink)] group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-[var(--color-ink)]">
                  {cat.label}
                </h3>
                <p className="text-xs text-[var(--color-ink-muted)] mt-1">
                  {cat.blurb}
                </p>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal id="catalog" className="scroll-mt-28 space-y-8" delay={1}>
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--color-ink)]">
              Explore Hardware.
            </h2>
            <p className="mt-2 max-w-[46ch] text-xs sm:text-sm leading-[1.5] text-[var(--color-ink-muted)]">
              Browse our mechanical keyboards, high-fidelity audio gear, and premium computer peripherals.
            </p>
          </div>

          <div className="space-y-4">
            <SearchBar query={searchQuery} onChange={setSearchQuery} />
            <CategoryFilter
              selectedCategory={selectedCategory}
              onChange={setSelectedCategory}
            />
          </div>

          <div className="min-h-[30vh]">
            <ProductGrid
              products={filteredProducts}
              onOpenDetails={setSelectedProduct}
            />
          </div>
        </Reveal>

        <Reveal className="rounded-[32px] border border-[var(--color-line)] bg-[var(--color-paper-dim)] p-8 sm:p-12" delay={2}>
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[var(--color-ink-faint)] uppercase">
              Checkout Protocol
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
              Three steps. No accounts.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                n: "01",
                title: "Add to sheet",
                text: "Browse the catalog and drop hardware into your checkout sheet.",
              },
              {
                n: "02",
                title: "Generate link",
                text: "We build a pre-filled WhatsApp message with your full order summary.",
              },
              {
                n: "03",
                title: "Confirm & ship",
                text: "Send the message, confirm availability, and we dispatch within 48 hours.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-2xl bg-white border border-[var(--color-line)] p-6"
              >
                <div className="text-2xl font-bold text-[var(--color-ink-faint)]">
                  {step.n}
                </div>
                <h3 className="mt-4 text-sm font-bold text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs text-[var(--color-ink-muted)] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalog"
              className="btn-capsule btn-ink text-xs font-semibold py-2.5 px-6 cursor-pointer inline-flex items-center gap-2"
            >
              Start an Order
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/support"
              className="btn-capsule btn-outline-dark text-xs font-semibold py-2.5 px-6 cursor-pointer inline-flex items-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Need Help?
            </a>
          </div>
        </Reveal>

        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </>
  );
}
