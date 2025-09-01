import React, { useEffect, useState } from "react";
import { getUserAccounts, getTransactions, transferMoney, createAccount } from "../api/api";
import { getAuth, clearAuth } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "./Dashboard.css";

export default function Dashboard() {
  const { userId, role, token } = getAuth();
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [initialBalance, setInitialBalance] = useState("");

  const [transferTo, setTransferTo] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferNote, setTransferNote] = useState("");

  // Redirect if not logged in
  useEffect(() => {
    if (!token) {
      toast.error("Please login first");
      navigate("/");
    }
  }, [token, navigate]);

  // Fetch user accounts
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await getUserAccounts(userId);
        setAccounts(data);
        toast.success("Accounts loaded successfully!");
      } catch (err) {
        console.error(err);
        toast.error(err.message || "Failed to load accounts");
      }
    };
    if (userId) fetchAccounts();
  }, [userId]);

  // Fetch transactions for selected account
  useEffect(() => {
    const fetchTransactions = async () => {
      if (!selectedAccount) return;
      try {
        const data = await getTransactions(selectedAccount);
        setTransactions(data);
        toast.success("Transactions loaded successfully!");
      } catch (err) {
        console.error(err);
        toast.error("Failed to load transactions");
      }
    };
    fetchTransactions();
  }, [selectedAccount]);

  const handleLogout = () => {
    clearAuth();
    toast.success("Logged out successfully!");
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  const handleAccountClick = (accountId) => {
    setSelectedAccount(accountId);
  };

  const handleCreateAccount = async () => {
    if (!initialBalance) {
      toast.error("Enter initial balance");
      return;
    }
    try {
      const account = await createAccount(userId, Number(initialBalance));
      toast.success(`Account created successfully: ${account.accountNumber}`);
      const updatedAccounts = await getUserAccounts(userId);
      setAccounts(updatedAccounts);
      setInitialBalance("");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Failed to create account");
    }
  };

  const handleTransfer = async () => {
    if (!selectedAccount) {
      toast.error("Select a source account first!");
      return;
    }
    if (!transferTo || !transferAmount) {
      toast.error("Enter target account and amount");
      return;
    }
    try {
      await transferMoney({
        fromAccountId: selectedAccount,
        toAccountId: Number(transferTo),
        amount: Number(transferAmount),
        note: transferNote
      });
      toast.success("Transfer successful!");
      const data = await getTransactions(selectedAccount);
      setTransactions(data);
      setTransferTo("");
      setTransferAmount("");
      setTransferNote("");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Transfer failed");
    }
  };

  const getTransactionType = (tx) => {
    if (tx.fromAccountId === selectedAccount) return "Debit";
    if (tx.toAccountId === selectedAccount) return "Credit";
    return "Unknown";
  };

  const exportCSV = () => {
    if (!transactions.length) return;
    const headers = ["ID", "Type", "Amount", "Timestamp"];
    const rows = transactions.map(tx => [
      tx.id,
      getTransactionType(tx),
      tx.amount,
      tx.timestamp
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `transactions_account_${selectedAccount}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV downloaded successfully!");
  };

  return (
    <div className="dashboard-container">
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="dashboard-header">
        <h2>Welcome, {role || "User"}</h2>
        <div>
          {role === "ADMIN" && (
            <button onClick={() => navigate("/admin")} className="admin-button">Admin Panel</button>
          )}
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </div>
      </div>

      <h3>Your Accounts</h3>
      <div className="accounts-container">
        {accounts.length === 0 ? (
          <p>No accounts found</p>
        ) : (
          accounts.map(acc => (
            <div
              key={acc.id}
              className={`account-card ${selectedAccount === acc.id ? "selected" : ""}`}
              onClick={() => handleAccountClick(acc.id)}
            >
              <p>Account No: {acc.accountNumber}</p>
              <p>Balance: {acc.balance}</p>
            </div>
          ))
        )}
      </div>

      {selectedAccount && (
        <>
          <div className="transactions-container">
            <h3>Transactions for Account {selectedAccount}</h3>
            {transactions.length === 0 ? (
              <p>No transactions found</p>
            ) : (
              <>
                <table className="transactions-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map(tx => (
                      <tr key={tx.id}>
                        <td>{tx.id}</td>
                        <td>{getTransactionType(tx)}</td>
                        <td>{tx.amount}</td>
                        <td>{tx.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button onClick={exportCSV} className="button">Download CSV</button>
              </>
            )}
          </div>

          <div className="transfer-container">
            <h3>Transfer Money from Account {selectedAccount}</h3>
            <input type="number" placeholder="To Account ID" value={transferTo} onChange={(e) => setTransferTo(e.target.value)} />
            <input type="number" placeholder="Amount" value={transferAmount} onChange={(e) => setTransferAmount(e.target.value)} />
            <input type="text" placeholder="Note (optional)" value={transferNote} onChange={(e) => setTransferNote(e.target.value)} />
            <button onClick={handleTransfer} className="button">Transfer</button>
          </div>
        </>
      )}

      <div className="create-account-container">
        <input type="number" placeholder="Initial Balance" value={initialBalance} onChange={(e) => setInitialBalance(e.target.value)} />
        <button onClick={handleCreateAccount} className="button">Create New Account</button>
      </div>
    </div>
  );
}
