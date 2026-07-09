import { useContext, useCallback } from "react";
import { Box, Grid } from "@mui/material";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import UserTable from "../components/UserTable";

import { UserContext } from "../context/UserContext";

import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import InventoryIcon from "@mui/icons-material/Inventory";

function Dashboard() {
  const { users, deleteUser } = useContext(UserContext);

  const handleDelete = useCallback(
    (id) => {
      deleteUser(id);
    },
    [deleteUser]
  );

  const handleEdit = useCallback((user) => {
    alert(`Edit User: ${user.name}`);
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
          background: "#f4f6f9",
          minHeight: "100vh",
        }}
      >
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard
              title="Total Users"
              value={users.length}
              growth="+12%"
              icon={<PeopleIcon fontSize="large" color="primary" />}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard
              title="Total Orders"
              value="560"
              growth="+8%"
              icon={<ShoppingCartIcon fontSize="large" color="success" />}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard
              title="Revenue"
              value="₹95,000"
              growth="+18%"
              icon={<CurrencyRupeeIcon fontSize="large" color="warning" />}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard
              title="Products"
              value="320"
              growth="+5%"
              icon={<InventoryIcon fontSize="large" color="secondary" />}
            />
          </Grid>
        </Grid>

        <UserTable
          users={users}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </Box>
    </>
  );
}

export default Dashboard;