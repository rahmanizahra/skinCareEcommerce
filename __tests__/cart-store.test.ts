import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "@/features/cart/store";

describe("useCartStore", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isOpen: false });
  });

  const testItem = {
    productId: "ser-001",
    name: "Vitamin C Serum",
    image: "https://example.com/img.jpg",
    price: 62,
    size: "30ml",
    quantity: 1,
  };

  it("adds a new item to the cart", () => {
    useCartStore.getState().addItem(testItem);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].productId).toBe("ser-001");
  });

  it("increments quantity for existing item", () => {
    useCartStore.getState().addItem(testItem);
    useCartStore.getState().addItem(testItem);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it("treats different sizes as separate items", () => {
    useCartStore.getState().addItem(testItem);
    useCartStore.getState().addItem({ ...testItem, size: "50ml" });
    expect(useCartStore.getState().items).toHaveLength(2);
  });

  it("removes an item", () => {
    useCartStore.getState().addItem(testItem);
    useCartStore.getState().removeItem("ser-001", "30ml");
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("updates quantity and removes when zero", () => {
    useCartStore.getState().addItem(testItem);
    useCartStore.getState().updateQuantity("ser-001", "30ml", 3);
    expect(useCartStore.getState().items[0].quantity).toBe(3);
    useCartStore.getState().updateQuantity("ser-001", "30ml", 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("clears the cart", () => {
    useCartStore.getState().addItem(testItem);
    useCartStore.getState().addItem({ ...testItem, productId: "mst-001" });
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("toggles cart open/close", () => {
    expect(useCartStore.getState().isOpen).toBe(false);
    useCartStore.getState().toggleCart();
    expect(useCartStore.getState().isOpen).toBe(true);
    useCartStore.getState().closeCart();
    expect(useCartStore.getState().isOpen).toBe(false);
  });
});
