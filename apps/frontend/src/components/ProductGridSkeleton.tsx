import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

/** Placeholder grid shown while products are loading. */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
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
      {Array.from({ length: count }).map((_, index) => (
        <Box key={index}>
          <Skeleton variant="rectangular" height={180} />
          <Skeleton sx={{ mt: 1 }} />
          <Skeleton width="40%" />
          <Skeleton variant="rounded" height={36} sx={{ mt: 1 }} />
        </Box>
      ))}
    </Box>
  );
}
