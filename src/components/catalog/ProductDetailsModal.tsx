"use client";

import { useEffect, useRef } from "react";
import { X, Plus } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart.store";
import { formatPrice } from "@/lib/pricing";

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailsModal({
  product,
  onClose,
}: ProductDetailsModalProps) {
  const addItem = useCartStore((state) => state.addItem);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  if (!product) return null;

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-[32px] border border-[var(--color-line)] shadow-2xl max-w-3xl w-full overflow-hidden relative max-h-[90vh] flex flex-col md:flex-row"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 hover:bg-neutral-100 rounded-full text-neutral-400 hover:text-[var(--color-ink)] transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-full md:w-1/2 aspect-square md:aspect-auto relative bg-[var(--color-paper-dim)] shrink-0 select-none">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            {product.inStock ? (
              <span className="pill-badge pill-badge-active bg-green-500/10 border-green-500/20 text-green-700 font-semibold text-[10px]">
                In Stock
              </span>
            ) : (
              <span className="pill-badge bg-neutral-200/50 border-neutral-300 text-neutral-500 font-semibold text-[10px]">
                Sold Out
              </span>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow overflow-y-auto">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold text-[var(--color-ink-faint)] uppercase tracking-widest block mb-1">
                {product.category}
              </span>
              <h2 className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight text-[var(--color-ink)] leading-tight">
                {product.name}
              </h2>
            </div>

            <div className="text-sm font-sans font-bold text-[var(--color-ink)]">
              {formatPrice(product.price)}
            </div>

            <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
              {product.description}
            </p>

            {product.features && product.features.length > 0 && (
              <div className="space-y-2 pt-2">
                <h4 className="font-sans font-bold text-[10px] tracking-widest text-[var(--color-ink-faint)] uppercase">
                  Technical Specifications
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]"
                    >
                      <span className="w-1.5 h-1.5 bg-[var(--color-ink-muted)] rounded-full"></span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-[var(--color-line)]">
            {product.inStock ? (
              <button
                onClick={() => {
                  addItem(product);
                  onClose();
                }}
                className="w-full btn-capsule btn-ink py-2.5 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                aria-label={`Add ${product.name} to checkout`}
              >
                <Plus className="w-4 h-4" />
                <span>Add to Checkout Sheet</span>
              </button>
            ) : (
              <button
                disabled
                className="w-full btn-capsule btn-outline-dark py-2.5 text-xs font-semibold opacity-40 cursor-not-allowed select-none"
                aria-label={`${product.name} is sold out`}
              >
                Sold Out / Temporarily Unavailable
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
