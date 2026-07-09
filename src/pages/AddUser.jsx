import { Box, Typography } from "@mui/material";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import UserForm from "../components/UserForm";

function AddUser() {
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

        <Typography
          variant="h4"
          fontWeight="bold"
          mb={3}
        >
          Add User
        </Typography>

        <UserForm />

      </Box>
    </>
  );
}

export default AddUser;