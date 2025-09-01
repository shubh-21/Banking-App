import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("accounts");
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loadingAccounts, setLoadingAccounts] = useState(false);
  const [loadingTx, setLoadingTx] = useState(false);
  const [newBalance, setNewBalance] = useState("");

  const userIdStr = localStorage.getItem("userId");
  const token = localStorage.getItem("token");
  const userId = Number(userIdStr);

  if (!userId || !token || isNaN(userId)) {
    toast.error("Session expired or invalid. Please log in again.");
    localStorage.clear();
    window.location.href = "/login";
  }

  /** --------------------------
   * API Calls
   ---------------------------*/
  const fetchAccounts = async () => {
    setLoadingAccounts(true);
    try {
      const res = await fetch(`http://localhost:8080/api/accounts/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch accounts");
      const data = await res.json();
      setAccounts(data);
    } catch (err) {
      console.error(err);
      toast.error("Error fetching accounts.");
    } finally {
      setLoadingAccounts(false);
    }
  };

  const fetchTransactions = async () => {
    if (accounts.length === 0) return setTransactions([]);
    setLoadingTx(true);
    try {
      const allTx = [];
      for (const acc of accounts) {
        const res = await fetch(
          `http://localhost:8080/api/transactions?accountId=${acc.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) throw new Error("Failed to fetch transactions for account " + acc.id);
        const data = await res.json();
        allTx.push(...data);
      }
      setTransactions(allTx);
    } catch (err) {
      console.error(err);
      toast.error("Error fetching transactions.");
    } finally {
      setLoadingTx(false);
    }
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!newBalance) return toast.error("Please enter initial balance");

    try {
      const res = await fetch(`http://localhost:8080/api/accounts/user/${userId}`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ balance: parseFloat(newBalance) }),
      });
      if (!res.ok) throw new Error("Failed to create account");
      toast.success("Account created!");
      setNewBalance("");
      fetchAccounts();
      setActiveTab("accounts");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  useEffect(() => {
    if (accounts.length > 0) fetchTransactions();
  }, [accounts]);

  /** --------------------------
   * Render Tabs
   ---------------------------*/
  const renderAccounts = () => (
    <div>
      <button
        onClick={fetchAccounts}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Refresh Accounts
      </button>
      {loadingAccounts ? (
        <p>Loading accounts...</p>
      ) : accounts.length > 0 ? (
        <ul>
          {accounts.map((acc) => (
            <li key={acc.id} className="p-2 border rounded mb-2">
              <strong>Account No:</strong> {acc.accountNumber} |{" "}
              <strong>Balance:</strong> ₹{acc.balance}
            </li>
          ))}
        </ul>
      ) : (
        <p>No accounts found.</p>
      )}
    </div>
  );

  const renderTransactions = () => (
    <div>
      <button
        onClick={fetchTransactions}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Refresh Transactions
      </button>
      {loadingTx ? (
        <p>Loading transactions...</p>
      ) : transactions.length > 0 ? (
        <ul>
          {transactions.map((tx) => (
            <li key={tx.id} className="p-2 border rounded mb-2">
              <strong>Transaction ID:</strong> {tx.id} |{" "}
              <strong>From:</strong> {tx.fromAccountId} |{" "}
              <strong>To:</strong> {tx.toAccountId} |{" "}
              <strong>Amount:</strong> ₹{tx.amount}
            </li>
          ))}
        </ul>
      ) : (
        <p>No transactions found.</p>
      )}
    </div>
  );

  const renderCreateAccount = () => (
    <div>
      <h3 className="font-semibold mb-2">Create New Account</h3>
      <form onSubmit={handleCreateAccount} className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Initial Balance"
          value={newBalance}
          onChange={(e) => setNewBalance(e.target.value)}
          className="border px-2 py-1 rounded"
          required
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          Create
        </button>
      </form>
    </div>
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">User Dashboard</h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Tab Buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("accounts")}
          className={`px-4 py-2 rounded ${activeTab === "accounts" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          Accounts
        </button>
        <button
          onClick={() => setActiveTab("transactions")}
          className={`px-4 py-2 rounded ${activeTab === "transactions" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          Transactions
        </button>
        <button
          onClick={() => setActiveTab("create")}
          className={`px-4 py-2 rounded ${activeTab === "create" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          Create Account
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "accounts" && renderAccounts()}
        {activeTab === "transactions" && renderTransactions()}
        {activeTab === "create" && renderCreateAccount()}
      </div>
    </div>
  );
};

export default UserDashboard;
