"use client";

import { cn } from "@/lib/utils";

export type CurrencyCode = "USD" | "BDT";

export function formatTemplatePrice(
  priceUsd: number,
  priceBdt: number,
  isFree: boolean,
  currency: CurrencyCode
): string {
  if (isFree || (priceUsd === 0 && priceBdt === 0)) {
    return "Free";
  }
  if (currency === "BDT") {
    return `৳${priceBdt.toLocaleString("en-US")}`;
  }
  return `$${priceUsd}`;
}

export function CurrencySwitcher({
  currency,
  onChange,
  className,
}: {
  currency: CurrencyCode;
  onChange: (c: CurrencyCode) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Select currency"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-paper p-1 text-xs font-semibold",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onChange("USD")}
        className={cn(
          "rounded-full px-3 py-1 transition-colors",
          currency === "USD"
            ? "bg-blue text-white"
            : "text-muted hover:text-ink"
        )}
      >
        USD ($)
      </button>
      <button
        type="button"
        onClick={() => onChange("BDT")}
        className={cn(
          "rounded-full px-3 py-1 transition-colors",
          currency === "BDT"
            ? "bg-blue text-white"
            : "text-muted hover:text-ink"
        )}
      >
        BDT (৳)
      </button>
    </div>
  );
}
