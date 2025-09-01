import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../api/users";

function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div>
      <h3>Users</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} ({u.role})
            <button onClick={() => handleDelete(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ManageUsers;
