import { useEffect, useState } from "react";
import { fetchProducts, type ProductFilters } from "../api/products";
import { ApiError } from "../api/client";
import type { Product } from "../types/product";

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
}

/**
 * Fetches products for the given filters, refetching whenever a filter
 * changes. Tracks loading and error state, and ignores stale responses so
 * rapid filter changes can't render out-of-order results.
 */
export function useProducts(filters: ProductFilters): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { type, search } = filters;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchProducts({ type, search })
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof ApiError ? err.message : "Failed to load products.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [type, search]);

  return { products, loading, error };
}
