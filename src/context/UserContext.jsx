import { createContext, useState } from "react";
import usersData from "../data/users";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(usersData);

  const addUser = (user) => {
    setUsers((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        ...user,
      },
    ]);
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const editUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
  };

  return (
    <UserContext.Provider
      value={{
        users,
        addUser,
        deleteUser,
        editUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};