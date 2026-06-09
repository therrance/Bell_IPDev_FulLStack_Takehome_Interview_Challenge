import { apiFetch } from "./client";
import type { Product } from "../types/product";

export function fetchWishlist(): Promise<Product[]> {
  return apiFetch<Product[]>("/wishlist");
}

export function addToWishlist(productId: number): Promise<Product> {
  return apiFetch<Product>("/wishlist", {
    method: "POST",
    body: JSON.stringify({ productId }),
  });
}

export function removeFromWishlist(productId: number): Promise<void> {
  return apiFetch<void>(`/wishlist/${productId}`, { method: "DELETE" });
}
