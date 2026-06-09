import { describe, it, expect, vi, beforeEach } from "vitest";
import { apiFetch, ApiError } from "./client";

describe("apiFetch", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the parsed JSON body for a successful response", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ hello: "world" }),
    }) as unknown as typeof fetch;

    await expect(apiFetch("/anything")).resolves.toEqual({ hello: "world" });
  });

  it("returns undefined for a 204 response without parsing a body", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
    }) as unknown as typeof fetch;

    await expect(apiFetch("/anything")).resolves.toBeUndefined();
  });

  it("throws an ApiError carrying the backend message and status", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 409,
      statusText: "Conflict",
      json: () => Promise.resolve({ message: "Already in the wishlist" }),
    }) as unknown as typeof fetch;

    await expect(apiFetch("/wishlist")).rejects.toMatchObject({
      name: "ApiError",
      status: 409,
      message: "Already in the wishlist",
    });
  });

  it("joins array validation messages into a single string", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      json: () => Promise.resolve({ message: ["a must be an int", "a > 0"] }),
    }) as unknown as typeof fetch;

    await expect(apiFetch("/wishlist")).rejects.toThrow(
      "a must be an int, a > 0",
    );
  });

  it("wraps network failures in a friendly ApiError", async () => {
    globalThis.fetch = vi
      .fn()
      .mockRejectedValue(
        new TypeError("Failed to fetch"),
      ) as unknown as typeof fetch;

    const error = await apiFetch("/anything").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(0);
  });
});
