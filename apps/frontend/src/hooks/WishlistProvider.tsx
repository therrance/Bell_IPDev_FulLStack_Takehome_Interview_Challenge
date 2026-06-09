import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addToWishlist,
  fetchWishlist,
  removeFromWishlist,
} from "../api/wishlist";
import type { Product } from "../types/product";

interface WishlistContextValue {
  items: Product[];
  count: number;
  loading: boolean;
  error: string | null;
  isWishlisted: (productId: number) => boolean;
  add: (product: Product) => Promise<void>;
  remove: (productId: number) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(
  undefined,
);

/**
 * Holds the wishlist in a single place so the catalog and the wishlist page
 * stay in sync. The list is loaded once on mount; add/remove update local
 * state on success and rethrow so callers can surface feedback.
 */
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchWishlist()
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        if (active) setError("Failed to load your wishlist.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const add = useCallback(async (product: Product) => {
    const added = await addToWishlist(product.id);
    setItems((current) =>
      current.some((item) => item.id === added.id)
        ? current
        : [...current, added],
    );
  }, []);

  const remove = useCallback(async (productId: number) => {
    await removeFromWishlist(productId);
    setItems((current) => current.filter((item) => item.id !== productId));
  }, []);

  const value = useMemo<WishlistContextValue>(() => {
    const ids = new Set(items.map((item) => item.id));
    return {
      items,
      count: items.length,
      loading,
      error,
      isWishlisted: (productId: number) => ids.has(productId),
      add,
      remove,
    };
  }, [items, loading, error, add, remove]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
