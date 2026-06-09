import { type ReactNode } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useWishlist } from "../hooks/WishlistProvider";

export function Layout({
  storeName,
  children,
}: {
  storeName: string;
  children: ReactNode;
}) {
  const { count } = useWishlist();
  const { pathname } = useLocation();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ color: "inherit", textDecoration: "none", flexGrow: 1 }}
          >
            {storeName}
          </Typography>
          <Button
            component={RouterLink}
            to="/wishlist"
            color="inherit"
            startIcon={
              <Badge badgeContent={count} color="error">
                <FavoriteIcon />
              </Badge>
            }
            aria-current={pathname === "/wishlist" ? "page" : undefined}
          >
            Wishlist
          </Button>
        </Toolbar>
      </AppBar>

      <Container component="main" sx={{ flex: 1, py: 4 }}>
        {children}
      </Container>
    </Box>
  );
}
