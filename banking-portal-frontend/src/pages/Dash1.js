// import React, { useEffect, useState } from "react";
// import { getRole, getToken, clearAuth } from "../api/auth";
// import {
//   listUsers,
//   createUser,
//   updateUserRole,
//   deleteUser,
//   listAccounts,
//   listTransactions,
// } from "../api/admin";
// import {
//   getMyAccounts,
//   getMyTransactions,
//   makeTransfer,
// } from "../api/user";

// // Helper to decode token and get user ID (if backend encodes it in token)
// const getUserIdFromToken = () => {
//   const token = getToken();
//   if (!token) return null;
//   try {
//     const payload = JSON.parse(atob(token.split(".")[1]));
//     return payload.userId;
//   } catch {
//     return null;
//   }
// };

// function Dashboard() {
//   const [role, setRole] = useState("");
//   const [userId, setUserId] = useState(null);
//   const [activeTab, setActiveTab] = useState("users");

//   // Admin states
//   const [users, setUsers] = useState([]);
//   const [accounts, setAccounts] = useState([]);
//   const [transactions, setTransactions] = useState([]);
//   const [newUser, setNewUser] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "USER",
//   });

//   // User states
//   const [myAccounts, setMyAccounts] = useState([]);
//   const [selectedAccount, setSelectedAccount] = useState(null);
//   const [myTransactions, setMyTransactions] = useState([]);
//   const [transferData, setTransferData] = useState({
//     toAccountId: "",
//     amount: "",
//   });

//   const [loading, setLoading] = useState(false);

//   /** ------------------------
//    * Initial Setup
//    -------------------------*/
//   useEffect(() => {
//     const roleFromStorage = getRole();
//     const uid = getUserIdFromToken();
//     setRole(roleFromStorage);
//     setUserId(uid);

//     if (roleFromStorage === "USER" && uid) {
//       loadMyAccounts(uid);
//     }
//   }, []);

//   /** ------------------------
//    * Admin Functions
//    -------------------------*/
//   const loadUsers = async () => {
//     setLoading(true);
//     try {
//       const data = await listUsers();
//       setUsers(data);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadAccounts = async () => {
//     setLoading(true);
//     try {
//       const data = await listAccounts();
//       setAccounts(data);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadTransactions = async () => {
//     setLoading(true);
//     try {
//       const data = await listTransactions();
//       setTransactions(data);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreateUser = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await createUser(newUser);
//       alert("User created successfully");
//       setNewUser({ name: "", email: "", password: "", role: "USER" });
//       loadUsers();
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdateRole = async (id, newRole) => {
//     setLoading(true);
//     try {
//       await updateUserRole(id, newRole);
//       alert("User role updated");
//       loadUsers();
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteUser = async (id) => {
//     if (!window.confirm("Are you sure to delete this user?")) return;
//     setLoading(true);
//     try {
//       await deleteUser(id);
//       loadUsers();
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /** ------------------------
//    * User Functions
//    -------------------------*/
//   const loadMyAccounts = async (uid = userId) => {
//     if (!uid) return;
//     setLoading(true);
//     try {
//       const data = await getMyAccounts(uid);
//       console.log(data);
      
//       setMyAccounts(data);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadMyTransactions = async (accountId) => {
//     setLoading(true);
//     try {
//       setSelectedAccount(accountId);
//       const data = await getMyTransactions(accountId);
//       setMyTransactions(data);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleTransfer = async () => {
//     if (!selectedAccount || !transferData.toAccountId || !transferData.amount) {
//       alert("Please fill in all transfer fields");
//       return;
//     }
//     setLoading(true);
//     try {
//       await makeTransfer(
//         selectedAccount,
//         transferData.toAccountId,
//         transferData.amount
//       );
//       alert("Transfer successful");
//       setTransferData({ toAccountId: "", amount: "" });
//       loadMyTransactions(selectedAccount);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /** ------------------------
//    * Logout
//    -------------------------*/
//   const handleLogout = () => {
//     clearAuth();
//     window.location.href = "/login";
//   };

//   /** ------------------------
//    * Render Admin Tabs
//    -------------------------*/
//   const renderAdminTabs = () => (
//     <>
//       <nav style={{ marginBottom: "20px" }}>
//         <button onClick={() => setActiveTab("users")}>Users</button>
//         <button onClick={() => setActiveTab("createUser")}>Create User</button>
//         <button onClick={() => setActiveTab("accounts")}>Accounts</button>
//         <button onClick={() => setActiveTab("transactions")}>
//           Transactions
//         </button>
//         <button onClick={handleLogout} style={{ float: "right" }}>
//           Logout
//         </button>
//       </nav>

//       {loading && <p>Loading...</p>}

//       {activeTab === "users" && renderUsers()}
//       {activeTab === "createUser" && renderCreateUser()}
//       {activeTab === "accounts" && renderAccounts()}
//       {activeTab === "transactions" && renderTransactions()}
//     </>
//   );

//   const renderUsers = () => (
//     <div>
//       <h3>User Management</h3>
//       <button onClick={loadUsers}>Refresh Users</button>
//       <table border="1" style={{ marginTop: "10px", width: "100%" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((u) => (
//             <tr key={u.id}>
//               <td>{u.id}</td>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>
//                 <select
//                   value={u.role}
//                   onChange={(e) => handleUpdateRole(u.id, e.target.value)}
//                 >
//                   <option value="USER">USER</option>
//                   <option value="ADMIN">ADMIN</option>
//                 </select>
//               </td>
//               <td>
//                 <button onClick={() => handleDeleteUser(u.id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );

//   const renderCreateUser = () => (
//     <div>
//       <h3>Create New User</h3>
//       <form
//         onSubmit={handleCreateUser}
//         style={{ display: "flex", flexDirection: "column", width: "300px" }}
//       >
//         <input
//           type="text"
//           placeholder="Name"
//           value={newUser.name}
//           onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={newUser.email}
//           onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={newUser.password}
//           onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
//           required
//         />
//         <select
//           value={newUser.role}
//           onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
//         >
//           <option value="USER">USER</option>
//           <option value="ADMIN">ADMIN</option>
//         </select>
//         <button type="submit" style={{ marginTop: "10px" }}>
//           Create
//         </button>
//       </form>
//     </div>
//   );

//   const renderAccounts = () => (
//     <div>
//       <h3>Accounts</h3>
//       <button onClick={loadAccounts}>Refresh Accounts</button>
//       <table border="1" style={{ marginTop: "10px", width: "100%" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Balance</th>
//             <th>User ID</th>
//           </tr>
//         </thead>
//         <tbody>
//           {accounts.map((a) => (
//             <tr key={a.id}>
//               <td>{a.id}</td>
//               <td>{a.balance}</td>
//               <td>{a.userId}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );

//   const renderTransactions = () => (
//     <div>
//       <h3>Transactions</h3>
//       <button onClick={loadTransactions}>Refresh Transactions</button>
//       <table border="1" style={{ marginTop: "10px", width: "100%" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>From</th>
//             <th>To</th>
//             <th>Amount</th>
//           </tr>
//         </thead>
//         <tbody>
//           {transactions.map((t) => (
//             <tr key={t.id}>
//               <td>{t.id}</td>
//               <td>{t.fromAccountId}</td>
//               <td>{t.toAccountId}</td>
//               <td>{t.amount}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );

//   /** ------------------------
//    * Render User Dashboard
//    -------------------------*/
//   const renderUserDashboard = () => (
//     <div>
//       <h3>My Accounts</h3>
//       <button onClick={() => loadMyAccounts(userId)}>Refresh My Accounts</button>
//       {myAccounts.length === 0 && <p>No accounts found.</p>}
//       <ul>
//         {myAccounts.map((acc) => (
//           <li
//             key={acc.id}
//             style={{ cursor: "pointer", margin: "5px 0" }}
//             onClick={() => loadMyTransactions(acc.id)}
//           >
//             Account #{acc.id} - Balance: ₹{acc.balance}
//           </li>
//         ))}
//       </ul>

//       {selectedAccount && (
//         <>
//           <h3>Transaction History</h3>
//           <ul>
//             {myTransactions.map((tx) => (
//               <li key={tx.id}>
//                 {tx.type} of ₹{tx.amount} on{" "}
//                 {new Date(tx.timestamp).toLocaleString()}
//               </li>
//             ))}
//           </ul>

//           <h3>Transfer Funds</h3>
//           <input
//             type="text"
//             placeholder="To Account ID"
//             value={transferData.toAccountId}
//             onChange={(e) =>
//               setTransferData({ ...transferData, toAccountId: e.target.value })
//             }
//           />
//           <input
//             type="number"
//             placeholder="Amount"
//             value={transferData.amount}
//             onChange={(e) =>
//               setTransferData({ ...transferData, amount: e.target.value })
//             }
//           />
//           <button onClick={handleTransfer}>Transfer</button>
//         </>
//       )}
//       <button onClick={handleLogout} style={{ marginTop: "20px" }}>
//         Logout
//       </button>
//     </div>
//   );

//   return (
//     <div className="dashboard">
//       <h1>Dashboard</h1>
//       {loading && <p>Loading...</p>}
//       {role === "ADMIN" ? renderAdminTabs() : renderUserDashboard()}
//     </div>
//   );
// }

// export default Dashboard;
