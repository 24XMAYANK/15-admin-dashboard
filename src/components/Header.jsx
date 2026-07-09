import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Avatar,
  IconButton,
  Button,
  Box,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Header() {
  return (
    <AppBar
      position="fixed"
      elevation={2}
      sx={{
        ml: "240px",
        width: "calc(100% - 240px)",
        bgcolor: "#ffffff",
        color: "#000",
      }}
    >
      <Toolbar>

        {/* Dashboard Title */}
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ flexGrow: 1 }}
        >
          Dashboard
        </Typography>

        {/* Search Box */}
        <TextField
          size="small"
          placeholder="Search..."
          sx={{
            width: {
              xs: 120,
              sm: 180,
              md: 250,
            },
            mr: 2,
            backgroundColor: "#fff",
            borderRadius: 1,
          }}
        />

        {/* Notification */}
        <IconButton color="inherit">
          <NotificationsIcon />
        </IconButton>

        {/* Admin Profile */}
        <Box
          display="flex"
          alignItems="center"
          ml={2}
          mr={2}
        >
          <Avatar sx={{ bgcolor: "#1976d2" }}>
            A
          </Avatar>

          <Typography
            sx={{
              ml: 1,
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            Admin
          </Typography>
        </Box>

        {/* Logout Button */}
        <Button
          variant="contained"
          color="error"
        >
          Logout
        </Button>

      </Toolbar>
    </AppBar>
  );
}

export default Header;