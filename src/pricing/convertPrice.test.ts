import { describe, it, expect, beforeEach } from "vitest";
import {
  cartTotalIqd,
  getRate,
  lineTotalIqd,
  resetRateCache,
  roundToNearest250,
} from "./convertPrice";

// A fake rates service. Change the number to try different rates.
const fakeRate = (rate: number) => async () => rate;

describe("convertPrice", () => {
  beforeEach(() => resetRateCache());

  it("rounds to the nearest 250 dinars", () => {
    expect(roundToNearest250(1310)).toBe(1250);
    expect(roundToNearest250(1400)).toBe(1500);
  });

  it("prices one cart line in IQD", () => {
    const line = { sku: "PHONE-01", priceUsd: 200, quantity: 2 };
    expect(lineTotalIqd(line, 1310)).toBe(524000);
  });

  it("totals a cart", async () => {
    const lines = [
      { sku: "PHONE-01", priceUsd: 200, quantity: 1 },
      { sku: "CABLE-07", priceUsd: 3, quantity: 2 },
    ];
    expect(await cartTotalIqd(lines, fakeRate(1310))).toBe(262000 + 2 * 4000);
  });

  it("uses the cached rate within 10 minutes", async () => {
    const start = Date.now();
    await getRate(fakeRate(1310), start);
    const later = start + 5 * 60 * 1000; // 5 minutes later
    expect(await getRate(fakeRate(1500), later)).toBe(1310);
  });

  // ---------------------------------------------------------------
  // YOUR TESTS: add your three unusual inputs below.
  // Example ideas: a negative quantity, a rate of 0,
  // or calling getRate again two hours later.
  // ---------------------------------------------------------------
  it.todo("my unusual input 1");
  it.todo("my unusual input 2");
  it.todo("my unusual input 3");
});
