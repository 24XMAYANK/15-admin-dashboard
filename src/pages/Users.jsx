import { useContext, useCallback } from "react";
import { Box, Typography } from "@mui/material";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import UserTable from "../components/UserTable";

import { UserContext } from "../context/UserContext";

function Users() {

  const { users, deleteUser } = useContext(UserContext);

  const handleDelete = useCallback((id) => {
    deleteUser(id);
  }, [deleteUser]);

  const handleEdit = useCallback((user) => {
    alert(`Edit User : ${user.name}`);
  }, []);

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
        >
          Users
        </Typography>

        <UserTable
          users={users}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />

      </Box>

    </>
  );
}

export default Users;