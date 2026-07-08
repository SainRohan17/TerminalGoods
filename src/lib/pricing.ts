import { CartItem } from "@/types/product";
import { shopConfig } from "@/config/shop";

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function calculateTax(subtotal: number): number {
  return Math.round(subtotal * shopConfig.taxRate * 100) / 100;
}

export function calculateShipping(subtotal: number): number {
  if (subtotal === 0 || subtotal >= shopConfig.freeShippingThreshold) {
    return 0;
  }
  return shopConfig.shippingCharge;
}

export function calculateTotal(subtotal: number, tax: number, shipping: number): number {
  return Math.round((subtotal + tax + shipping) * 100) / 100;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: shopConfig.currency.code,
    maximumFractionDigits: 2,
  }).format(amount);
}
