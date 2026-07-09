import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../context/UserContext";

import {
  Box,
  TextField,
  MenuItem,
  Button,
  Paper,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";

function UserForm() {
  const { addUser } = useContext(UserContext);

  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    addUser(data);
    setOpen(true);
    reset();
  };

  return (
    <>
      <Paper sx={{ p: 4, borderRadius: 3 }}>

        <Typography variant="h5" mb={3}>
          Add New User
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          display="flex"
          flexDirection="column"
          gap={3}
        >

          <TextField
            label="Full Name"
            {...register("name", {
              required: "Full Name is required",
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid Email",
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Phone Number"
            {...register("phone", {
              required: "Phone Number is required",
            })}
            error={!!errors.phone}
            helperText={errors.phone?.message}
          />

          <TextField
            select
            label="Role"
            defaultValue="User"
            {...register("role")}
          >
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Manager">Manager</MenuItem>
            <MenuItem value="User">User</MenuItem>
          </TextField>

          <TextField
            select
            label="Status"
            defaultValue="Active"
            {...register("status")}
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>

          <Button
            variant="contained"
            size="large"
            type="submit"
          >
            Add User
          </Button>

        </Box>

      </Paper>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
      >
        <Alert severity="success">
          User Added Successfully!
        </Alert>
      </Snackbar>
    </>
  );
}

export default UserForm;