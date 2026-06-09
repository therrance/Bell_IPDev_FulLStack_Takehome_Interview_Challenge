import { useState } from "react";
import Button from "@mui/material/Button";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useWishlist } from "../hooks/WishlistProvider";
import { useFeedback } from "../hooks/FeedbackProvider";
import { ApiError } from "../api/client";
import type { Product } from "../types/product";

export function WishlistButton({ product }: { product: Product }) {
  const { isWishlisted, add, remove } = useWishlist();
  const { notify } = useFeedback();
  const [pending, setPending] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handleClick = async () => {
    setPending(true);
    try {
      if (wishlisted) {
        await remove(product.id);
        notify(`Removed "${product.name}" from your wishlist`, "info");
      } else {
        await add(product);
        notify(`Added "${product.name}" to your wishlist`);
      }
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Something went wrong. Please try again.";
      notify(message, "error");
    } finally {
      setPending(false);
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={pending}
      variant={wishlisted ? "outlined" : "contained"}
      color={wishlisted ? "secondary" : "primary"}
      startIcon={wishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      fullWidth
    >
      {wishlisted ? "In Wishlist" : "Add to Wishlist"}
    </Button>
  );
}
