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
  // YOUR TESTS — Task A2. Spec: week5/spec-a2-rate-cache.md
  // ---------------------------------------------------------------

  const MINUTE = 60 * 1000;

  // A rates service that is down. `calls` records how many times it was asked,
  // which is what tells "served from a live cache" apart from
  // "cache expired, fetch tried, fetch failed, fell back to the old rate".
  const failingRate = () => {
    const state = { calls: 0 };
    return {
      state,
      fetch: async (): Promise<number> => {
        state.calls++;
        throw new Error("rates service is down");
      },
    };
  };

  it("refreshes the rate after 10 minutes", async () => {
    const start = Date.now();
    await getRate(fakeRate(1310), start);
    expect(await getRate(fakeRate(1500), start + 10 * MINUTE)).toBe(1500);
  });

  it("serves the last good rate when a fetch fails inside the hour", async () => {
    const start = Date.now();
    await getRate(fakeRate(1310), start);
    const down = failingRate();
    expect(await getRate(down.fetch, start + 20 * MINUTE)).toBe(1310);
    // It must really have tried: the 10-minute cache had expired by now.
    expect(down.state.calls).toBe(1);
  });

  it("throws when a fetch fails more than an hour after the last good rate", async () => {
    const start = Date.now();
    await getRate(fakeRate(1310), start);
    const down = failingRate();
    await expect(getRate(down.fetch, start + 61 * MINUTE)).rejects.toThrow();
  });

  it("never shows an unusable rate", async () => {
    for (const bad of [0, -5, NaN, Infinity]) {
      resetRateCache();
      const start = Date.now();
      await getRate(fakeRate(1310), start);
      expect(await getRate(fakeRate(bad), start + 11 * MINUTE)).toBe(1310);
      // The bad rate was never cached, so the next good one still gets through.
      expect(await getRate(fakeRate(1500), start + 12 * MINUTE)).toBe(1500);
    }
  });

  it("rejects a negative quantity", () => {
    expect(() =>
      lineTotalIqd({ sku: "PHONE-01", priceUsd: 200, quantity: -1 }, 1310)
    ).toThrow();
  });

  it("does not extend the hour by serving a stale rate", async () => {
    const start = Date.now();
    await getRate(fakeRate(1310), start);
    const down = failingRate();
    expect(await getRate(down.fetch, start + 20 * MINUTE)).toBe(1310);
    // The window runs from the last success at `start`, not from the stale read.
    await expect(getRate(down.fetch, start + 61 * MINUTE)).rejects.toThrow();
  });

  it("throws when the very first fetch fails", async () => {
    const down = failingRate();
    await expect(getRate(down.fetch, Date.now())).rejects.toThrow();
  });

  it("rejects a quantity of zero", () => {
    expect(() =>
      lineTotalIqd({ sku: "CABLE-07", priceUsd: 3, quantity: 0 }, 1310)
    ).toThrow();
  });

  it("rejects a fractional quantity", () => {
    expect(() =>
      lineTotalIqd({ sku: "CABLE-07", priceUsd: 3, quantity: 1.5 }, 1310)
    ).toThrow();
  });

  it("throws on an unusable first rate and caches nothing", async () => {
    for (const bad of [0, NaN]) {
      resetRateCache();
      const start = Date.now();
      await expect(getRate(fakeRate(bad), start)).rejects.toThrow();
      // Nothing was cached, so the next good rate is fetched as normal.
      expect(await getRate(fakeRate(1310), start + MINUTE)).toBe(1310);
    }
  });
});
