import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Snackbar,
  Alert,
} from "@mui/material";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Settings() {
  const [theme, setTheme] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    setOpen(true);
  };

  return (
    <>
      <Sidebar />
      <Header />

      <Box
        sx={{
          ml: "240px",
          mt: "90px",
          p: 4,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Settings
        </Typography>

        <Paper sx={{ p: 4, borderRadius: 3 }}>

          <TextField
            fullWidth
            label="Admin Name"
            defaultValue="Mayank Patel"
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Email"
            defaultValue="admin@gmail.com"
            sx={{ mb: 3 }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={theme}
                onChange={() => setTheme(!theme)}
              />
            }
            label="Dark Theme (UI Only)"
          />

          <Button
            variant="contained"
            sx={{ mt: 3 }}
            onClick={handleSave}
          >
            Save
          </Button>

        </Paper>

        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={() => setOpen(false)}
        >
          <Alert severity="success">
            Settings Saved Successfully
          </Alert>
        </Snackbar>

      </Box>
    </>
  );
}

export default Settings;