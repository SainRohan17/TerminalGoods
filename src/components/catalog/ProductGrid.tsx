"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onOpenDetails?: (product: Product) => void;
  pageSize?: number;
}

export function ProductGrid({
  products,
  onOpenDetails,
  pageSize = 9,
}: ProductGridProps) {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [products]);

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-[var(--color-line)] bg-white rounded-[28px] py-16 px-6 text-center select-none shadow-xs">
        <AlertTriangle className="w-8 h-8 text-neutral-400 mb-3" />
        <h3 className="font-sans font-bold text-xs tracking-widest text-[var(--color-ink)] uppercase mb-2">
          No Results Found
        </h3>
        <p className="text-xs text-[var(--color-ink-muted)] max-w-xs leading-relaxed">
          No products match your current search query or category parameters. Try clearing your filters or testing other terms.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(products.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = products.slice(startIndex, startIndex + pageSize);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpenDetails={onOpenDetails}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4 select-none">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink-muted)] hover:border-neutral-300 hover:text-[var(--color-ink)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const isActive = currentPage === page;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`inline-flex h-9 min-w-9 items-center justify-center px-3 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isActive
                  ? "bg-[var(--color-ink)] border-[var(--color-ink)] text-[var(--color-paper)]"
                  : "bg-white border-[var(--color-line)] text-[var(--color-ink-muted)] hover:border-neutral-300 hover:text-[var(--color-ink)]"
                  }`}
                aria-label={`Go to page ${page}`}
                aria-current={isActive ? "page" : undefined}
              >
                {page}
              </button>
            );
          })}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink-muted)] hover:border-neutral-300 hover:text-[var(--color-ink)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
