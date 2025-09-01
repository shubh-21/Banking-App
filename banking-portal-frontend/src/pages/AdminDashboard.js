import React, { useEffect, useState } from "react";
import { getToken, clearAuth } from "../api/auth";
import './AdminDashboard.css';
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import {
  listUsers,
  createUser,
  updateUserRole,
  deleteUser,
  listAccounts,
  listTransactions,
} from "../api/admin";

const getRoleFromToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch {
    return null;
  }
};

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  /** ------------------------
   * Admin Functions
   -------------------------*/
  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await listUsers();
      setUsers(data);
      toast.success("Users loaded successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const data = await listAccounts();
      setAccounts(data);
      toast.success("Accounts loaded successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to load accounts");
    } finally {
      setLoading(false);
    }
  };

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const data = await listTransactions();
      setTransactions(data);
      toast.success("Transactions loaded successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createUser(newUser);
      toast.success("User created successfully!");
      setNewUser({ name: "", email: "", password: "", role: "USER" });
      loadUsers();
    } catch (err) {
      toast.error(err.message || "Failed to create user");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRole = async (id, newRole) => {
    setLoading(true);
    try {
      await updateUserRole(id, newRole);
      toast.success("User role updated successfully!");
      loadUsers();
    } catch (err) {
      toast.error(err.message || "Failed to update role");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure to delete this user?")) return;
    setLoading(true);
    try {
      await deleteUser(id);
      toast.success("User deleted successfully!");
      loadUsers();
    } catch (err) {
      toast.error(err.message || "Failed to delete user");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    toast.success("Logged out successfully!");
    setTimeout(() => {
      window.location.href = "/login";
    }, 1000);
  };

  /** ------------------------
   * Render Tabs
   -------------------------*/
  const renderUsers = () => (
    <div>
      <h3>User Management</h3>
      <button className="button refresh-button" onClick={loadUsers}>Refresh Users</button>
      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <select value={u.role} onChange={(e) => handleUpdateRole(u.id, e.target.value)}>
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </td>
              <td>
                <button className="delete-button" onClick={() => handleDeleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderCreateUser = () => (
    <div className="create-user-form">
      <h3>Create New User</h3>
      <form onSubmit={handleCreateUser}>
        <input type="text" placeholder="Name" value={newUser.name} onChange={(e) => setNewUser({...newUser, name:e.target.value})} required />
        <input type="email" placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email:e.target.value})} required />
        <input type="password" placeholder="Password" value={newUser.password} onChange={(e) => setNewUser({...newUser, password:e.target.value})} required />
        <select value={newUser.role} onChange={(e) => setNewUser({...newUser, role:e.target.value})}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        <button type="submit" className="button create-button">Create</button>
      </form>
    </div>
  );

  const renderAccounts = () => (
    <div>
      <h3>Accounts</h3>
      <button className="button refresh-button" onClick={loadAccounts}>Refresh Accounts</button>
      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Balance</th>
            <th>User ID</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.balance}</td>
              <td>{a.userId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderTransactions = () => (
    <div>
      <h3>Transactions</h3>
      <button className="button refresh-button" onClick={loadTransactions}>Refresh Transactions</button>
      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>From</th>
            <th>To</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.fromAccountId}</td>
              <td>{t.toAccountId}</td>
              <td>{t.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAdminTabs = () => (
    <>
      <nav>
        <button onClick={() => setActiveTab("users")}>Users</button>
        <button onClick={() => setActiveTab("createUser")}>Create User</button>
        <button onClick={() => setActiveTab("accounts")}>Accounts</button>
        <button onClick={() => setActiveTab("transactions")}>Transactions</button>
        <div className="top-right-buttons">
          <button className="user-panel-button" onClick={() => window.location.href="/dashboard"}>User Panel</button>
          <button className="button logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {loading && <p>Loading...</p>}

      {activeTab === "users" && renderUsers()}
      {activeTab === "createUser" && renderCreateUser()}
      {activeTab === "accounts" && renderAccounts()}
      {activeTab === "transactions" && renderTransactions()}

      <ToastContainer position="top-center" autoClose={2000} />
    </>
  );

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      {renderAdminTabs()}
    </div>
  );
}

export default AdminDashboard;
