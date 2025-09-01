import { useEffect, useState } from "react";
import { getToken } from "../api/auth";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/transactions?accountId=1", {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => res.json())
      .then(data => setTransactions(data));
  }, []);

  return (
    <div className="container mt-5">
      <h2>Transaction History</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th><th>From</th><th>To</th><th>Amount</th><th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id}>
              <td>{tx.id}</td>
              <td>{tx.fromAccountId}</td>
              <td>{tx.toAccountId}</td>
              <td>₹{tx.amount}</td>
              <td>{tx.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
