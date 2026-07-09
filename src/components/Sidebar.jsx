import {
  Drawer,
  Toolbar,
  Typography,
  List,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SettingsIcon from "@mui/icons-material/Settings";

import SidebarItem from "./SidebarItem";

const drawerWidth = 240;

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "#1e293b",
          color: "#fff",
        },
      }}
    >
      <Toolbar>
        <Typography variant="h5" fontWeight="bold">
          Admin Panel
        </Typography>
      </Toolbar>

      <List sx={{ p: 2 }}>
        <SidebarItem
          icon={<DashboardIcon />}
          text="Dashboard"
          path="/"
        />

        <SidebarItem
          icon={<PeopleIcon />}
          text="Users"
          path="/users"
        />

        <SidebarItem
          icon={<PersonAddIcon />}
          text="Add User"
          path="/add-user"
        />

        <SidebarItem
          icon={<SettingsIcon />}
          text="Settings"
          path="/settings"
        />
      </List>
    </Drawer>
  );
}

export default Sidebar;