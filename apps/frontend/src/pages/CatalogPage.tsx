import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { SearchBar } from "../components/SearchBar";
import { TypeFilter } from "../components/TypeFilter";
import { ProductGrid } from "../components/ProductGrid";
import { ProductGridSkeleton } from "../components/ProductGridSkeleton";
import { useProducts } from "../hooks/useProducts";
import { useProductTypes } from "../hooks/useProductTypes";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

export function CatalogPage() {
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);

  const types = useProductTypes();
  const { products, loading, error } = useProducts({
    type,
    search: debouncedSearch,
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          alignItems: { sm: "center" },
        }}
      >
        <SearchBar value={search} onChange={setSearch} />
        <TypeFilter types={types} value={type} onChange={setType} />
      </Box>

      {error ? (
        <Alert severity="error">{error}</Alert>
      ) : loading ? (
        <ProductGridSkeleton />
      ) : products.length === 0 ? (
        <Box sx={{ py: 6, textAlign: "center" }}>
          <Typography color="text.secondary">
            No products match your filters.
          </Typography>
        </Box>
      ) : (
        <ProductGrid products={products} />
      )}
    </Box>
  );
}
