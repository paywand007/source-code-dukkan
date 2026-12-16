# Case A: Dukkan

Dukkan sells phones, laptops and accessories online. It started in Erbil in 2022 with two people and an Instagram page. Today it has nine staff, a website, and customers across Iraq. Dukkan buys most of its products from suppliers in US dollars and sells them in Iraqi dinars. Customers pay by card or in cash when the parcel arrives.

The tech team is three developers. To move faster, they now use an AI coding agent for most new features. The code works and the tests pass. Nobody has had time to read all of it carefully.

You have just joined the team.

*Dukkan is a fictional company created for this course.*

## The code

- TypeScript on Node.js, with tests in Vitest.
- To start, run `npm install` once. Then run `npm test` to run all tests, or `npx vitest run src/cart` to run the tests for one folder.
- Each module has a test file next to it, ending in `.test.ts`. Add your own tests at the bottom of that file, where it says `YOUR TESTS`.

## Checks

The same checks run on GitHub for every pull request (see `.github/workflows/ci.yml`). You can run them on your computer too:

- `npx eslint .` (lint)
- `npx tsc --noEmit` (types)
- `npm test` (tests)

## Written with AI

| Module | What it does |
| --- | --- |
| `src/pricing/convertPrice.ts` | Converts dollar prices to dinars. Keeps the exchange rate for 10 minutes and rounds prices to 250 dinars. |
| `src/cart/applyDiscount.ts` | Applies discount codes, such as Eid offers, to the cart total. |
| `src/checkout/placeOrder.ts` | Charges the customer's card, tries again if the payment provider is slow, and saves the order. |
| `src/delivery/estimateDelivery.ts` | Tells the customer when the order will arrive. Couriers do not deliver on Fridays. |

## What is happening at Dukkan now

- **Prices.** The website shows prices in dinars, but the dollar rate changes during the day. Customers complain when a price changes between the cart and the payment page. The owner is not sure whether to show dollars, dinars or both.
- **The year-end sale.** The owner wants a big sale in the last week of December, with more discount codes than ever before.
- **Cash on delivery.** Some customers refuse the parcel at the door, and Dukkan pays the courier anyway. The owner wants an AI tool that gives each cash order a "risk score" and blocks the risky ones.

You will work in this code in Weeks 5 to 7. Week 6 material is in `week6/` and Week 7 material in `week7/`.
