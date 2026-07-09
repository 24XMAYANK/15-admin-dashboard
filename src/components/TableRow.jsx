import React from "react";
import {
  TableRow,
  TableCell,
  Chip,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const UserRow = React.memo(({ user, onDelete, onEdit }) => {
  return (
    <TableRow hover>

      <TableCell>{user.id}</TableCell>

      <TableCell>{user.name}</TableCell>

      <TableCell>{user.email}</TableCell>

      <TableCell>{user.phone}</TableCell>

      <TableCell>{user.role}</TableCell>

      <TableCell>
        <Chip
          label={user.status}
          color={user.status === "Active" ? "success" : "error"}
          size="small"
        />
      </TableCell>

      <TableCell>

        <IconButton
          color="primary"
          onClick={() => onEdit(user)}
        >
          <EditIcon />
        </IconButton>

        <IconButton
          color="error"
          onClick={() => onDelete(user.id)}
        >
          <DeleteIcon />
        </IconButton>

      </TableCell>

    </TableRow>
  );
});

export default UserRow;