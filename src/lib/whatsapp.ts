import { CartItem } from "@/types/product";
import { shopConfig } from "@/config/shop";
import {
  calculateSubtotal,
  calculateTax,
  calculateShipping,
  calculateTotal,
  formatPrice,
} from "./pricing";

export function buildWaUrl(items: CartItem[]): string {
  if (items.length === 0) return "";

  const subtotal = calculateSubtotal(items);
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);
  const total = calculateTotal(subtotal, tax, shipping);

  let message = `Hello! I would like to place an order from ${shopConfig.name}:\n\n`;

  items.forEach((item) => {
    const itemTotal = item.product.price * item.quantity;
    message += `• ${item.quantity} × ${item.product.name} — ${formatPrice(itemTotal)}\n`;
  });

  message += `\nSubtotal: ${formatPrice(subtotal)}`;
  message += `\nTax (${shopConfig.taxRate * 100}%): ${formatPrice(tax)}`;
  if (shipping > 0) {
    message += `\nShipping: ${formatPrice(shipping)}`;
  } else {
    message += `\nShipping: FREE`;
  }
  message += `\nTotal: ${formatPrice(total)}\n\n`;
  message += `Please confirm availability and sharing details for payment. Thanks!`;

  const cleanedPhone = shopConfig.phone.replace(/[^0-9]/g, "");
  const encodedText = encodeURIComponent(message);

  return `https://wa.me/${cleanedPhone}?text=${encodedText}`;
}
