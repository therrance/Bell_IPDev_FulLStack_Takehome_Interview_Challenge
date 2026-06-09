import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import type { Product } from "../types/product";
import { WishlistButton } from "./WishlistButton";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card
      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
      data-testid="product-card"
    >
      <CardMedia
        component="img"
        height="180"
        image={product.image}
        alt={product.name}
        sx={{ objectFit: "cover" }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 1,
          }}
        >
          <Typography variant="h6" component="h2">
            {product.name}
          </Typography>
          <Chip label={product.type} size="small" />
        </Box>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
          {priceFormatter.format(product.price)}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <WishlistButton product={product} />
      </CardActions>
    </Card>
  );
}
