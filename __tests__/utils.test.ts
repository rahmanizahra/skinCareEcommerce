import { describe, it, expect } from "vitest";
import { formatPrice, calculateCartSummary, cn, truncate, getDiscountPercent } from "@/lib/utils";

describe("formatPrice", () => {
  it("formats a number as USD currency", () => {
    expect(formatPrice(36)).toBe("$36.00");
  });
  it("formats cents correctly", () => {
    expect(formatPrice(36.5)).toBe("$36.50");
  });
});

describe("calculateCartSummary", () => {
  it("computes correct totals for multiple items", () => {
    const items = [
      { price: 36, quantity: 2 },
      { price: 62, quantity: 1 },
    ];
    const result = calculateCartSummary(items);
    expect(result.subtotal).toBe(134);
    expect(result.itemCount).toBe(3);
    expect(result.tax).toBe(11.06);
    expect(result.shipping).toBe(0); // free over $75
    expect(result.total).toBe(145.06);
  });

  it("adds shipping for orders under $75", () => {
    const result = calculateCartSummary([{ price: 18, quantity: 1 }]);
    expect(result.shipping).toBe(5.99);
  });

  it("returns zeros for empty cart", () => {
    const result = calculateCartSummary([]);
    expect(result.subtotal).toBe(0);
    expect(result.total).toBe(0);
    expect(result.itemCount).toBe(0);
  });
});

describe("cn", () => {
  it("merges Tailwind classes", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });
});

describe("truncate", () => {
  it("truncates long text", () => {
    expect(truncate("Hello World", 5)).toBe("Hello…");
  });
  it("does not truncate short text", () => {
    expect(truncate("Hi", 5)).toBe("Hi");
  });
});

describe("getDiscountPercent", () => {
  it("calculates discount percentage", () => {
    expect(getDiscountPercent(68, 78)).toBe(13);
  });
});
