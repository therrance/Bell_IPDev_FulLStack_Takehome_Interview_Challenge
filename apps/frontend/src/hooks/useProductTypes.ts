import { useEffect, useState } from "react";
import { fetchProductTypes } from "../api/products";

/** Loads the distinct product types once, for the filter dropdown. */
export function useProductTypes(): string[] {
  const [types, setTypes] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    fetchProductTypes()
      .then((data) => {
        if (active) setTypes(data);
      })
      .catch(() => {
        // A failed type list only disables filtering; the catalog still loads,
        // so this is intentionally non-fatal.
      });

    return () => {
      active = false;
    };
  }, []);

  return types;
}
