import { describe, it, expect } from "vitest";
import { shippingSchema, paymentSchema } from "@/features/checkout/schemas";

describe("shippingSchema", () => {
  const valid = {
    firstName: "Mina", lastName: "Rahmani", email: "mina@example.com",
    phone: "4155550123", address: "24 Market St", city: "San Francisco",
    state: "CA", zip: "94103", country: "US",
  };

  it("accepts valid shipping data", () => {
    expect(shippingSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects missing first name", () => {
    expect(shippingSchema.safeParse({ ...valid, firstName: "" }).success).toBe(false);
  });

  it("rejects invalid email", () => {
    expect(shippingSchema.safeParse({ ...valid, email: "notanemail" }).success).toBe(false);
  });

  it("rejects short zip", () => {
    expect(shippingSchema.safeParse({ ...valid, zip: "12" }).success).toBe(false);
  });
});

describe("paymentSchema", () => {
  const valid = {
    cardNumber: "1234567890123456", cardName: "Mina Rahmani",
    expiry: "12/28", cvv: "123",
  };

  it("accepts valid payment data", () => {
    expect(paymentSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects non-digit card number", () => {
    expect(paymentSchema.safeParse({ ...valid, cardNumber: "abcd1234abcd1234" }).success).toBe(false);
  });

  it("rejects bad expiry format", () => {
    expect(paymentSchema.safeParse({ ...valid, expiry: "13/28" }).success).toBe(false);
    expect(paymentSchema.safeParse({ ...valid, expiry: "12-28" }).success).toBe(false);
  });

  it("rejects short CVV", () => {
    expect(paymentSchema.safeParse({ ...valid, cvv: "12" }).success).toBe(false);
  });
});
