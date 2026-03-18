import { useState } from "react";
import { Box,IconButton } from "@mui/material";
import { Menu } from "@mui/icons-material";

export default function Topbar({ onSidebarToggle }) {
  const [search, setSearch] = useState("");

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px",
        borderBottom: "1px solid #222",
      }}
    >
      <div style={{ display: "flex", gap: "10px" }}>
        <IconButton onClick={onSidebarToggle}><Menu /></IconButton>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Box>
        <IconButton>
      
        </IconButton>
      </Box>
    </div>
  );
}