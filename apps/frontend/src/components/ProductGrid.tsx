import Box from "@mui/material/Box";
import { ProductCard } from "./ProductCard";
import type { Product } from "../types/product";

/** Responsive grid of product cards. */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 3,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
          lg: "repeat(4, 1fr)",
        },
      }}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Box>
  );
}
