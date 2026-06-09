import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";
import { ProductGrid } from "../components/ProductGrid";
import { ProductGridSkeleton } from "../components/ProductGridSkeleton";
import { useWishlist } from "../hooks/WishlistProvider";

export function WishlistPage() {
  const { items, loading, error } = useWishlist();

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (loading) {
    return <ProductGridSkeleton count={4} />;
  }

  if (items.length === 0) {
    return (
      <Box
        sx={{
          py: 6,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography color="text.secondary">Your wishlist is empty.</Typography>
        <Button component={RouterLink} to="/" variant="contained">
          Browse the catalog
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Typography variant="h5" component="h2">
        Your Wishlist ({items.length})
      </Typography>
      <ProductGrid products={items} />
    </Box>
  );
}
