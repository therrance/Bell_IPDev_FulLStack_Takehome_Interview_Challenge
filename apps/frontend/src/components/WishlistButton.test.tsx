import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { WishlistButton } from "./WishlistButton";
import { WishlistProvider } from "../hooks/WishlistProvider";
import { FeedbackProvider } from "../hooks/FeedbackProvider";
import type { Product } from "../types/product";

const product: Product = {
  id: 1,
  name: "Wireless Headphones",
  type: "Electronics",
  price: 79.99,
  image: "http://example.com/headphones.jpg",
};

function renderButton() {
  return render(
    <FeedbackProvider>
      <WishlistProvider>
        <WishlistButton product={product} />
      </WishlistProvider>
    </FeedbackProvider>,
  );
}

describe("WishlistButton", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("adds the product and reflects the wishlisted state", async () => {
    globalThis.fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url.endsWith("/wishlist") && init?.method === "POST") {
        return Promise.resolve({
          ok: true,
          status: 201,
          json: () => Promise.resolve(product),
        } as Response);
      }
      // Initial GET /wishlist
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve([]),
      } as Response);
    }) as unknown as typeof fetch;

    renderButton();

    const button = await screen.findByRole("button", {
      name: /add to wishlist/i,
    });
    fireEvent.click(button);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /in wishlist/i }),
      ).toBeInTheDocument();
    });
  });

  it("surfaces a server error without changing state", async () => {
    globalThis.fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url.endsWith("/wishlist") && init?.method === "POST") {
        return Promise.resolve({
          ok: false,
          status: 409,
          statusText: "Conflict",
          json: () =>
            Promise.resolve({ message: "Product is already in the wishlist" }),
        } as Response);
      }
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve([]),
      } as Response);
    }) as unknown as typeof fetch;

    renderButton();

    const button = await screen.findByRole("button", {
      name: /add to wishlist/i,
    });
    fireEvent.click(button);

    await waitFor(() => {
      expect(
        screen.getByText("Product is already in the wishlist"),
      ).toBeInTheDocument();
    });
    expect(
      screen.getByRole("button", { name: /add to wishlist/i }),
    ).toBeInTheDocument();
  });
});
