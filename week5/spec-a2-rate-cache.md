# Spec — Task A2: the exchange rate that never changes

**Module:** `src/pricing/convertPrice.ts` · **Branch:** `week5-rate-cache` · Paywand, 22 December 2026

## Problem

Two faults, both reported by Karwan, both in this module.

1. **The cache never expires.** `getRate` measures the age in seconds but stores the timestamp in milliseconds, so the age is always a large negative number and always below the TTL. The rate freezes at the first value the process fetched and changes only on restart — Finance's "same rate all day".
2. **A negative quantity gives a negative price.** `lineTotalIqd` multiplies by `quantity` unchecked, so `-1` subtracts from the cart total and a customer can lower their own bill.

The existing test asserts only that the rate is *still cached* after five minutes — true for the wrong reason. Nothing tested that it ever refreshes.

## Expected behaviour

1. Serve the cached rate for 10 minutes, then fetch a new one.
2. A rate is usable only if it is finite and above zero.
3. If a fetch fails or returns an unusable rate, serve the last good rate — but only within 1 hour of the last **successful** fetch. After that, throw.
4. Serving a stale rate does not update `cachedAt`, so repeated failures cannot extend the hour.
5. A failed or unusable first fetch throws, and caches nothing.
6. `lineTotalIqd` rejects any quantity that is not a whole number above zero.
7. Rounding is unchanged.

## Decisions

1. **Milliseconds everywhere**, comparing `now - cachedAt`. One unit, no division, so the units cannot drift apart again.
2. **One hour of staleness, measured from the last success.** Keeps the shop open through a short outage while bounding the error; measuring from the last success rather than the last attempt is what makes the bound hold.
3. **A bad rate is treated exactly like a failed fetch.** A service returning `0` is as broken as one returning an error — one code path, not two.
4. **Reject only non-finite rates and rates ≤ 0.** These cannot be prices: `0` makes every product free, `NaN` poisons every total. Judging whether a *positive, finite* rate looks right is Finance's call, not a bug fix.
5. **`lineTotalIqd` throws** on anything but a positive integer. A `-1` is a bug or an attack upstream, not a customer's intent, and a fraction would break the rounded-to-250 promise. Support sees a clear error instead of a wrong price.
6. **Rounding untouched:** round the unit price, then multiply. Changing it would move every price on the site, which nobody asked for.
7. **Both boundaries inclusive:** refetch at exactly 10 minutes, throw at exactly 1 hour. The stated limits are the limits.

## Out of scope

- **A plausibility band** (say 1,000–2,000 IQD per USD) — **follow-up for Finance**. The only check that would catch `1.31` instead of `1310`, which looks entirely normal on the page.
- **Timeouts and hangs on `fetchRate`.** The 1-hour fallback only helps once a fetch *fails*; one that never returns never reaches it.
- **Concurrent fetches.** On a cold cache, 40 products fire 40 parallel calls, last to resolve wins. Fixing the TTL exposes this for the first time.
- **Tasks A1 and A3.** One task, one spec, one change.
- **Prices changing between cart and payment page.** Needs a rate quoted against an order, not a working TTL.
- **Dollars, dinars or both.** The owner's open question, not a code change.

## Tests

Ten at the `YOUR TESTS` marker: refresh at 10 minutes; failed fetch inside the hour (asserting the fetcher really was called); failed fetch past the hour; a stale read not extending the hour; an unusable rate for `0`, `-5`, `NaN` and `Infinity`; an unusable first rate caching nothing; a failed first fetch; and quantity `-1`, `0` and `1.5`. All four original tests still pass untouched.
