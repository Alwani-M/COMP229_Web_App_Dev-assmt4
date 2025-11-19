import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../services/userService.js";
import { pageStyle, buttonStyle, deleteButtonStyle } from "../styles/formStyles";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getAllUsers();
      setUsers(data);
    }
    load();
  }, []);

  const removeUser = async (id) => {
    await deleteUser(id);
    setUsers(users.filter((u) => u._id !== id));
  };

  return (
    <div style={pageStyle}>
      <h1>All Users</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u._id} style={{ marginBottom: "10px" }}>
              <strong>{u.name}</strong> — {u.email}
              <button
                style={{ ...deleteButtonStyle, marginLeft: "10px" }}
                onClick={() => removeUser(u._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
