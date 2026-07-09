import React from "react";
import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";

const SidebarItem = React.memo(({ icon, text, path }) => {
  const navigate = useNavigate();

  return (
    <ListItemButton
      onClick={() => navigate(path)}
      sx={{
        borderRadius: 2,
        mb: 1,
        "&:hover": {
          bgcolor: "#1976d2",
          color: "#fff",
        },
      }}
    >
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText primary={text} />
    </ListItemButton>
  );
});

export default SidebarItem;