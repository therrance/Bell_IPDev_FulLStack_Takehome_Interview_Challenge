import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";

const ALL_TYPES = "all";

interface TypeFilterProps {
  types: string[];
  value: string;
  onChange: (type: string) => void;
}

/** Dropdown to filter the catalog by product type. */
export function TypeFilter({ types, value, onChange }: TypeFilterProps) {
  return (
    <TextField
      select
      label="Type"
      size="small"
      value={value || ALL_TYPES}
      onChange={(event) =>
        onChange(event.target.value === ALL_TYPES ? "" : event.target.value)
      }
      sx={{ minWidth: 160 }}
    >
      <MenuItem value={ALL_TYPES}>All types</MenuItem>
      {types.map((type) => (
        <MenuItem key={type} value={type}>
          {type}
        </MenuItem>
      ))}
    </TextField>
  );
}
