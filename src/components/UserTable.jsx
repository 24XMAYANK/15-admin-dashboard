import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
} from "@mui/material";

import TableRowItem from "./TableRow";

function UserTable({ users, onDelete, onEdit }) {
  return (
    <Paper sx={{ mt: 4, borderRadius: 3 }}>

      <Typography
        variant="h6"
        sx={{ p: 2 }}
      >
        Users List
      </Typography>

      <Table>

        <TableHead>

          <TableRow>

            <TableCell>ID</TableCell>

            <TableCell>Name</TableCell>

            <TableCell>Email</TableCell>

            <TableCell>Phone</TableCell>

            <TableCell>Role</TableCell>

            <TableCell>Status</TableCell>

            <TableCell>Actions</TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {users.map((user) => (
            <TableRowItem
              key={user.id}
              user={user}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}

        </TableBody>

      </Table>

    </Paper>
  );
}

export default UserTable;