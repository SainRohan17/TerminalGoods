"use client";

import { useEffect, useRef } from "react";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart.store";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSheet({ isOpen, onClose }: CartSheetProps) {
  const { items, clearCart } = useCartStore();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleBackdropClick}
      className="sheet-overlay flex justify-end select-none"
    >
      <div
        ref={drawerRef}
        className="sheet-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="p-6 border-b border-[var(--color-line)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[var(--color-ink)] rounded-full"></span>
            <h2
              id="cart-title"
              className="font-sans font-bold text-xs tracking-wider uppercase text-[var(--color-ink)]"
            >
              Checkout Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-100 rounded-full text-neutral-400 hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <ShoppingBag className="w-10 h-10 text-neutral-300 mb-3" />
              <h3 className="font-sans font-bold text-xs tracking-wider text-neutral-400 uppercase mb-2">
                Cart is Empty
              </h3>
              <p className="text-[11px] text-[var(--color-ink-muted)] max-w-[200px] leading-relaxed">
                Browse our product catalog to add hardware items to your active order sheet.
              </p>
            </div>
          ) : (
            <>
              <div className="flex justify-end">
                <button
                  onClick={clearCart}
                  className="inline-flex h-7 items-center gap-1.5 py-1 px-3 rounded-full border border-[var(--color-line)] bg-white text-[10px] font-semibold text-[var(--color-ink-muted)] hover:border-neutral-300 hover:text-[var(--color-ink)] transition-all cursor-pointer"
                  aria-label="Clear all cart items"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear List</span>
                </button>
              </div>

              <div className="divide-y divide-[var(--color-line)]">
                {items.map((item) => (
                  <CartItemRow key={item.product.id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[var(--color-line)] bg-[var(--color-paper-dim)]">
            <CartSummary items={items} />
          </div>
        )}
      </div>
    </div>
  );
}
