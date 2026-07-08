"use client";

import { MessageCircle } from "lucide-react";
import { CartItem } from "@/types/product";
import { shopConfig } from "@/config/shop";
import {
  calculateSubtotal,
  calculateTax,
  calculateShipping,
  calculateTotal,
  formatPrice,
} from "@/lib/pricing";
import { buildWaUrl } from "@/lib/whatsapp";

interface CartSummaryProps {
  items: CartItem[];
}

export function CartSummary({ items }: CartSummaryProps) {
  const subtotal = calculateSubtotal(items);
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);
  const total = calculateTotal(subtotal, tax, shipping);

  const handleCheckout = () => {
    const waUrl = buildWaUrl(items);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bg-white border border-[var(--color-line)] p-5 rounded-[24px] shadow-xs">
      <h4 className="font-sans font-bold text-[10px] tracking-widest text-[var(--color-ink-faint)] uppercase mb-4">
        Order Summary
      </h4>

      <div className="space-y-2.5 text-xs text-[var(--color-ink-muted)] pb-4 border-b border-[var(--color-line)]">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="text-[var(--color-ink)] font-semibold">
            {formatPrice(subtotal)}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Tax ({shopConfig.taxRate * 100}%)</span>
          <span className="text-[var(--color-ink)] font-semibold">
            {formatPrice(tax)}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Shipping Charge</span>
          {shipping > 0 ? (
            <span className="text-[var(--color-ink)] font-semibold">
              {formatPrice(shipping)}
            </span>
          ) : (
            <span className="text-green-700 font-bold text-[11px]">FREE</span>
          )}
        </div>
      </div>

      <div className="flex justify-between items-baseline pt-4 pb-5">
        <span className="font-sans font-bold text-xs text-[var(--color-ink)]">
          Total Payable
        </span>
        <span className="font-sans font-extrabold text-base text-[var(--color-ink)]">
          {formatPrice(total)}
        </span>
      </div>

      <button
        onClick={handleCheckout}
        disabled={items.length === 0}
        className="w-full btn-capsule btn-ink py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Send order via WhatsApp"
      >
        <MessageCircle className="w-4 h-4 fill-current stroke-none" />
        <span>Checkout on WhatsApp</span>
      </button>

      <p className="text-[9px] text-center text-neutral-400 mt-3 leading-relaxed">
        Checkout runs through WhatsApp chat protocol. Fulfillment and payment details are settled directly with our team.
      </p>
    </div>
  );
}
