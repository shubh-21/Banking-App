import { useState } from "react";
import { getToken } from "../api/auth";
import { toast } from "react-toastify";

export default function TransferFunds() {
  const [fromAccountId, setFrom] = useState("");
  const [toAccountId, setTo] = useState("");
  const [amount, setAmount] = useState("");

  const handleTransfer = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/transactions/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ fromAccountId: Number(fromAccountId), toAccountId: Number(toAccountId), amount: Number(amount) })
      });
      if (!res.ok) throw new Error("Transfer failed");
      toast.success("Transfer successful!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Transfer Funds</h2>
      <form onSubmit={handleTransfer}>
        <input className="form-control mb-2" type="text" placeholder="From Account ID" value={fromAccountId} onChange={(e) => setFrom(e.target.value)} required />
        <input className="form-control mb-2" type="text" placeholder="To Account ID" value={toAccountId} onChange={(e) => setTo(e.target.value)} required />
        <input className="form-control mb-2" type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <button className="btn btn-primary w-100">Transfer</button>
      </form>
    </div>
  );
}
