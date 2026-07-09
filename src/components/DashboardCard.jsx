import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

const DashboardCard = React.memo(
  ({ title, value, growth, icon }) => {
    return (
      <Card
        sx={{
          borderRadius: 4,
          boxShadow: 4,
        }}
      >
        <CardContent>

          <Box
            display="flex"
            justifyContent="space-between"
          >
            {icon}

            <Typography color="green">
              {growth}
            </Typography>
          </Box>

          <Typography mt={2}>
            {title}
          </Typography>

          <Typography
            variant="h4"
            fontWeight="bold"
          >
            {value}
          </Typography>

        </CardContent>
      </Card>
    );
  }
);

export default DashboardCard;