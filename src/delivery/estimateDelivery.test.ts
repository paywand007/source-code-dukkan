import { describe, it, expect } from "vitest";
import { deliveryDaysFor, deliveryMessage, estimateDelivery } from "./estimateDelivery";

// Times are written in UTC. Iraq is UTC+3, so 09:00 UTC is 12:00 noon in Erbil.

describe("estimateDelivery", () => {
  it("knows the main cities", () => {
    expect(deliveryDaysFor("Erbil")).toBe(1);
    expect(deliveryDaysFor(" Basra ")).toBe(3);
  });

  it("delivers to Erbil the next day", () => {
    const mondayNoon = new Date("2026-11-16T09:00:00Z"); // Monday
    expect(deliveryMessage("Erbil", mondayNoon)).toBe("Arrives on Tuesday 17 November");
  });

  it("skips Friday", () => {
    const thursdayNoon = new Date("2026-11-19T09:00:00Z"); // Thursday
    // Erbil = 1 day. Friday is skipped, so Saturday.
    expect(estimateDelivery("Erbil", thursdayNoon).toISOString().slice(0, 10)).toBe(
      "2026-11-21"
    );
  });

  // ---------------------------------------------------------------
  // YOUR TESTS: add your three unusual inputs below.
  // Example ideas: a city spelled another way ("Sulaimani", "Hawler"),
  // a city that is not in the list, or an order placed late at night
  // in Erbil.
  // ---------------------------------------------------------------
  it.todo("my unusual input 1");
  it.todo("my unusual input 2");
  it.todo("my unusual input 3");
});
