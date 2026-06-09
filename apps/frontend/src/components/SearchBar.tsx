import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Free-text search over product names. */
export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <TextField
      label="Search products"
      size="small"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      sx={{ flexGrow: 1, minWidth: 200 }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
