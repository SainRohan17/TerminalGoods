"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart.store";
import { shopConfig } from "@/config/shop";
import { CartSheet } from "@/components/cart/CartSheet";

export function Header() {
  const [mounted, setMounted] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = useCartStore((state) => state.items);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = mounted
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    if (target.startsWith("#")) {
      const id = target.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    if (target.startsWith("/")) {
      if (pathname === "/") {
        const id = target.split("#")[1];
        if (id) {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            return;
          }
        }
      }
      router.push(target);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 sm:top-4 z-50 select-none w-full transition-all duration-500 ease-[var(--ease-norma)] px-4 sm:px-6 ${scrolled ? "pt-3 sm:pt-0" : "pt-4 sm:pt-4"
          }`}
      >
        <div
          className={`mx-auto h-14 flex items-center justify-between transition-all duration-500 ease-[var(--ease-norma)] ${scrolled
            ? "header-floating"
            : "header-attached"
            }`}
        >
          <a
            href="/"
            onClick={(e) => handleNav(e, "/")}
            className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-ink)]"></span>
            <span className="font-sans font-bold text-xs tracking-wider uppercase text-[var(--color-ink)]">
              {shopConfig.name.split(" ")[0]}
              <span className="text-neutral-400">.</span>
              {shopConfig.name.split(" ")[1]}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 p-0.5 rounded-full border border-white/55 bg-white/45 text-[var(--color-ink-muted)] text-[11px] font-medium transition-colors">
            <a
              href="/#catalog"
              onClick={(e) => handleNav(e, "/#catalog")}
              className="px-3 py-1 rounded-full transition-all cursor-pointer hover:text-[var(--color-ink)] hover:bg-white/70"
            >
              Keyboards
            </a>
            <a
              href="/#catalog"
              onClick={(e) => handleNav(e, "/#catalog")}
              className="px-3 py-1 rounded-full transition-all cursor-pointer hover:text-[var(--color-ink)] hover:bg-white/70"
            >
              Audio
            </a>
            <a
              href="/#catalog"
              onClick={(e) => handleNav(e, "/#catalog")}
              className="px-3 py-1 rounded-full transition-all cursor-pointer hover:text-[var(--color-ink)] hover:bg-white/70"
            >
              Desk Gear
            </a>
            <a
              href="/support"
              onClick={(e) => handleNav(e, "/support")}
              className="px-3 py-1 rounded-full transition-all cursor-pointer hover:text-[var(--color-ink)] hover:bg-white/70"
            >
              Support
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold active:scale-95 transition-all cursor-pointer bg-[var(--color-ink)] text-[var(--color-paper)] hover:opacity-90"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center text-[9px] font-bold px-1 rounded-full bg-white text-[var(--color-ink)]">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="header-spacer" aria-hidden="true"></div>

      <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
