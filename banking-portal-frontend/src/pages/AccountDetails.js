import { useEffect, useState } from "react";
import { getToken } from "../api/auth";
import './AdminDashboard.css';



export default function AccountDetails() {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/accounts/", {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => res.json())
      .then(data => setAccount(data));
  }, []);

  return (
    <div className="container mt-5">
      <h2>Account Details</h2>
      {account ? (
        <ul>
          <li>ID: {account.id}</li>
          <li>Name: {account.name}</li>
          <li>Balance: ₹{account.balance}</li>
        </ul>
      ) : <p>Loading...</p>}
    </div>
  );
}
