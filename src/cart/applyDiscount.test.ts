import { describe, it, expect } from "vitest";
import { applyDiscounts, Discount, DiscountError } from "./applyDiscount";

const catalog: Discount[] = [
  { code: "EID10", kind: "percent", value: 10, expiresAt: "2026-12-31" },
  { code: "WELCOME", kind: "fixed", value: 25000, minTotalIqd: 100000 },
];

const midDecember = new Date("2026-12-15T12:00:00Z");

describe("applyDiscounts", () => {
  it("applies a percent code", () => {
    expect(applyDiscounts(200000, ["EID10"], catalog, midDecember)).toBe(180000);
  });

  it("applies a fixed code", () => {
    expect(applyDiscounts(200000, ["WELCOME"], catalog, midDecember)).toBe(175000);
  });

  it("rejects an unknown code", () => {
    expect(() => applyDiscounts(200000, ["FREE"], catalog, midDecember)).toThrow(
      DiscountError
    );
  });

  it("rejects an expired code", () => {
    const january = new Date("2027-01-02T12:00:00Z");
    expect(() => applyDiscounts(200000, ["EID10"], catalog, january)).toThrow(
      DiscountError
    );
  });

  // ---------------------------------------------------------------
  // YOUR TESTS: add your three unusual inputs below.
  // Example ideas: the same code twice, two codes in a different
  // order, a small cart, or the last day of a code.
  // ---------------------------------------------------------------
  it.todo("my unusual input 1");
  it.todo("my unusual input 2");
  it.todo("my unusual input 3");
});
