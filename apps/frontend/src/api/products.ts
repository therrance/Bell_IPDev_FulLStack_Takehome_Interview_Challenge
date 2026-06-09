import { apiFetch } from "./client";
import type { Product } from "../types/product";

export interface ProductFilters {
  type?: string;
  search?: string;
}

export function fetchProducts(
  filters: ProductFilters = {},
): Promise<Product[]> {
  const params = new URLSearchParams();
  if (filters.type) params.set("type", filters.type);
  if (filters.search) params.set("search", filters.search);

  const query = params.toString();
  return apiFetch<Product[]>(`/products${query ? `?${query}` : ""}`);
}

export function fetchProductTypes(): Promise<string[]> {
  return apiFetch<string[]>("/products/types");
}
