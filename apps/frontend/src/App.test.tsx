import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

/**
 * Routes each API path used on first render to a canned response so the app
 * mounts without a real backend. Individual tests can override entries.
 */
function mockApi(overrides: Record<string, unknown> = {}) {
  const responses: Record<string, unknown> = {
    "/store-name": { name: "The Tech Library" },
    "/products": [
      {
        id: 1,
        name: "Wireless Headphones",
        type: "Electronics",
        price: 79.99,
        image: "http://example.com/headphones.jpg",
      },
    ],
    "/products/types": ["Books", "Clothing", "Electronics"],
    "/wishlist": [],
    ...overrides,
  };

  globalThis.fetch = vi.fn((input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : input.toString();
    const match = Object.keys(responses).find((path) =>
      url.includes(`/api${path}`),
    );
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve(match ? responses[match] : []),
    } as Response);
  }) as unknown as typeof fetch;
}

describe("App", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches and displays the store name in the app bar", async () => {
    mockApi();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("The Tech Library")).toBeInTheDocument();
    });
  });

  it("renders the product catalog from the API", async () => {
    mockApi();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
    });
    expect(screen.getByText("$79.99")).toBeInTheDocument();
  });

  it("shows an empty-state message when no products match", async () => {
    mockApi({ "/products": [] });
    render(<App />);

    await waitFor(() => {
      expect(
        screen.getByText("No products match your filters."),
      ).toBeInTheDocument();
    });
  });
});
