import { describe, it, expect } from "vitest";
import {
  Order,
  OrderStore,
  PaymentFailedError,
  PaymentGateway,
  placeOrder,
  TimeoutError,
} from "./placeOrder";

// A fake payment provider that records every charge it makes.
class FakeGateway implements PaymentGateway {
  charges: { amountIqd: number; cardToken: string }[] = [];
  attempts = 0;
  constructor(private behaviour: "ok" | "always-timeout" = "ok") {}

  async charge(amountIqd: number, cardToken: string): Promise<string> {
    this.attempts++;
    if (this.behaviour === "always-timeout") {
      throw new TimeoutError("no answer from provider");
    }
    this.charges.push({ amountIqd, cardToken });
    return `PAY-${this.charges.length}`;
  }
}

class MemoryStore implements OrderStore {
  orders: Order[] = [];
  async save(order: Order) {
    this.orders.push(order);
  }
}

describe("placeOrder", () => {
  it("charges once and saves the order", async () => {
    const gateway = new FakeGateway();
    const store = new MemoryStore();
    const order = await placeOrder("C-1", 250000, "tok_123", gateway, store, 0);

    expect(gateway.charges).toHaveLength(1);
    expect(store.orders).toHaveLength(1);
    expect(order.paymentId).toBe("PAY-1");
  });

  it("gives up after three timeouts", async () => {
    const gateway = new FakeGateway("always-timeout");
    const store = new MemoryStore();
    await expect(
      placeOrder("C-1", 250000, "tok_123", gateway, store, 0)
    ).rejects.toThrow(PaymentFailedError);
    expect(gateway.attempts).toBe(3);
    expect(store.orders).toHaveLength(0);
  });

  // ---------------------------------------------------------------
  // YOUR TESTS: add your three unusual inputs below.
  // Example ideas: a provider that is slow to answer, or a store
  // that fails to save. Count the charges and the saved orders.
  // ---------------------------------------------------------------
  it.todo("my unusual input 1");
  it.todo("my unusual input 2");
  it.todo("my unusual input 3");
});
