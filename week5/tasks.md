# Week 5: tasks for "Spec, plan, build"

Choose **one** task. Each one arrives the way real work often does: as a short message from a colleague, with details missing. Turning it into a clear spec is your job. Where a detail is missing, decide, and write your decision in the spec.

Do not fix the other tasks at the same time. One task, one spec, one small change.

## Task A1: discount codes for the year-end sale

> **Rawan (owner), on Slack:** The sale starts next week and we'll have lots of codes. Last Eid a customer typed EID10 three times and got 30% off?! And someone told me a code stopped working on its last day. Can you make the discounts safe before the sale? Also a total should never go below zero, obviously.

Code: `src/cart/applyDiscount.ts`

## Task A2: the exchange rate that never changes

> **Karwan (developer), on Slack:** Finance says the dollar rate on the site was the same all day yesterday, even though the market moved twice. The rate is supposed to refresh every 10 minutes. Can you look at the cache in convertPrice? While you're there: support had an order with quantity -1 that produced a negative price. That shouldn't be possible.

Code: `src/pricing/convertPrice.ts`

## Task A3: "arrives in 2 days" for cities we don't serve

> **Bilal (support), on Slack:** A customer in Hilla was promised delivery in 2 days. We don't have a courier there at all. And customers who type "Arbil" or "Hewler" instead of "Erbil" are told 2 days when it's really 1. Can the delivery estimate stop guessing?

Code: `src/delivery/estimateDelivery.ts`

---

*All people and messages are fictional and created for this course.*
