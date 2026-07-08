"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { CartItem } from "@/types/product";
import { useCartStore } from "@/store/cart.store";
import { formatPrice } from "@/lib/pricing";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();

  const itemTotal = item.product.price * item.quantity;

  return (
    <div className="flex gap-4 py-4 border-b border-[var(--color-line)] items-center">
      <div className="relative w-14 h-14 bg-[var(--color-paper-dim)] border border-[var(--color-line)] rounded-xl overflow-hidden shrink-0 select-none">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>

      <div className="flex-grow min-w-0">
        <h4 className="font-sans font-bold text-xs text-[var(--color-ink)] truncate mb-0.5">
          {item.product.name}
        </h4>
        <div className="text-[10px] text-[var(--color-ink-muted)] mb-2">
          {formatPrice(item.product.price)} each
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            className="p-1 hover:bg-neutral-100 rounded-full text-neutral-400 hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="font-sans text-xs w-6 text-center text-[var(--color-ink)] font-semibold">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="p-1 hover:bg-neutral-100 rounded-full text-neutral-400 hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            aria-label="Increase quantity"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 shrink-0">
        <span className="font-sans font-bold text-xs text-[var(--color-ink)]">
          {formatPrice(itemTotal)}
        </span>
        <button
          onClick={() => removeItem(item.product.id)}
          className="p-1 text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
          aria-label="Remove item"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
