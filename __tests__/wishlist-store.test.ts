import { describe, it, expect, beforeEach } from "vitest";
import { useWishlistStore } from "@/features/wishlist/store";

describe("useWishlistStore", () => {
  beforeEach(() => {
    useWishlistStore.setState({ items: [] });
  });

  it("adds a product ID", () => {
    useWishlistStore.getState().addItem("ser-001");
    expect(useWishlistStore.getState().items).toContain("ser-001");
  });

  it("does not add duplicates", () => {
    useWishlistStore.getState().addItem("ser-001");
    useWishlistStore.getState().addItem("ser-001");
    expect(useWishlistStore.getState().items).toHaveLength(1);
  });

  it("toggles item in and out", () => {
    useWishlistStore.getState().toggleItem("ser-001");
    expect(useWishlistStore.getState().items).toContain("ser-001");
    useWishlistStore.getState().toggleItem("ser-001");
    expect(useWishlistStore.getState().items).not.toContain("ser-001");
  });

  it("removes an item", () => {
    useWishlistStore.getState().addItem("ser-001");
    useWishlistStore.getState().removeItem("ser-001");
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });

  it("checks if wishlisted", () => {
    expect(useWishlistStore.getState().isWishlisted("ser-001")).toBe(false);
    useWishlistStore.getState().addItem("ser-001");
    expect(useWishlistStore.getState().isWishlisted("ser-001")).toBe(true);
  });

  it("clears all items", () => {
    useWishlistStore.getState().addItem("ser-001");
    useWishlistStore.getState().addItem("mst-001");
    useWishlistStore.getState().clearAll();
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });
});
