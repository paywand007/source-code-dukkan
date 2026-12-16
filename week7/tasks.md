# Week 7: tasks for "Ticket to merge"

Choose **two** tasks. Turn each message into a ticket as a GitHub Issue, using the issue template "Ticket". Then decide which ticket goes to the agent and which stays with a person, and write why.

## Task A7-1: no deliveries on public holidays

> **Bilal (support), on Slack:** Customers who ordered on 31 December were promised delivery on 1 January. Couriers don't work on public holidays. Can the estimate skip holidays? Operations will send us the list of holidays every year.

Code: `src/delivery/estimateDelivery.ts`

## Task A7-2: refund one item, not the whole order

> **Rawan (owner), on WhatsApp:** When one item in an order is out of stock, we cancel the whole order and customers get angry. We should refund only the missing item and send the rest. Can the agent do this tonight? The sale starts on the 26th.

Code: `src/checkout/placeOrder.ts` (the payment gateway has no refund method yet)

## Task A7-3: help support see why payments fail

> **Karwan (developer), on Slack:** Support keeps asking why a customer's payment failed, and we can't tell them. Can we log every failed payment with all the details, so support can look it up?

Code: `src/checkout/placeOrder.ts`

---

*All people and messages are fictional and created for this course.*
