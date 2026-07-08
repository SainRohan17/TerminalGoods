"use client";

import { Plus } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart.store";
import { formatPrice } from "@/lib/pricing";

interface ProductCardProps {
  product: Product;
  onOpenDetails?: (product: Product) => void;
}

export function ProductCard({ product, onOpenDetails }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) {
      return;
    }
    if (onOpenDetails) {
      onOpenDetails(product);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="group bg-white border border-[var(--color-line)] hover:border-neutral-300 rounded-[28px] overflow-hidden transition-all duration-300 ease-[var(--ease-norma)] flex flex-col justify-between hover:shadow-[0_12px_36px_rgba(0,0,0,0.03)] cursor-pointer"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-paper-dim)] border-b border-[var(--color-line)] select-none">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-[var(--ease-norma)] group-hover:scale-[1.03]"
          />

          <div className="absolute top-4 right-4">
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

        <div className="p-6">
          <span className="text-[10px] font-bold text-[var(--color-ink-faint)] uppercase tracking-widest block mb-1">
            {product.category}
          </span>
          <h3 className="font-sans font-bold text-sm tracking-tight text-[var(--color-ink)] line-clamp-1 mb-2 group-hover:text-black transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-[var(--color-ink-muted)] line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>

          {product.features && product.features.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {product.features.slice(0, 3).map((feat, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--color-paper-dim)] border border-[var(--color-line)] text-[var(--color-ink-muted)]"
                >
                  {feat}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="p-6 pt-0 flex items-center justify-between gap-4 mt-auto border-t border-neutral-50/50">
        <div className="flex flex-col">
          <span className="text-[9px] font-bold tracking-widest text-[var(--color-ink-faint)] uppercase">
            Price
          </span>
          <span className="font-sans font-bold text-sm text-[var(--color-ink)]">
            {formatPrice(product.price)}
          </span>
        </div>

        {product.inStock ? (
          <button
            onClick={() => addItem(product)}
            className="btn-capsule btn-ink py-1.5 px-4 text-xs font-semibold select-none flex items-center gap-1 cursor-pointer"
            aria-label={`Add ${product.name} to checkout`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        ) : (
          <button
            disabled
            className="btn-capsule btn-outline-dark py-1.5 px-3 text-xs font-semibold opacity-40 cursor-not-allowed select-none"
            aria-label={`${product.name} is unavailable`}
          >
            Unavailable
          </button>
        )}
      </div>
    </div>
  );
}
