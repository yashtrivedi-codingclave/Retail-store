export { cn } from "cn";

/** Format a number as USD currency */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Compute "Save X%" from retail and sale prices */
export function savingsPercent(retail: number, sale: number): number {
  return Math.round(((retail - sale) / retail) * 100);
}

