/** Format a number as Indian Rupees (e.g. ₹49,900) */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Site-wide launch discount shown on catalog & packages */
export const SITE_DISCOUNT_PERCENT = 20;

/** MRP / original price from discounted sale price */
export function getOriginalPrice(salePrice: number): number {
  return Math.round(salePrice / (1 - SITE_DISCOUNT_PERCENT / 100) / 100) * 100;
}

export function getDiscountAmount(salePrice: number): number {
  return getOriginalPrice(salePrice) - salePrice;
}
