const API_BASE = "http://localhost:8080/api/accounts";

const fetchWithAuth = (url, options = {}) => {
  const token = localStorage.getItem("token");
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
};

export const getUserAccounts = async (userId) => {
  if (!userId) throw new Error("User ID is missing");
  console.log("Fetching accounts for userId:", userId);
  const response = await fetchWithAuth(`${API_BASE}?userId=${userId}`);
  if (!response.ok) throw new Error("Failed to fetch accounts");
  const data = await response.json();
  console.log("Fetched accounts:", data);
  return data;
};


// Fetch transactions for a given account
export const getTransactions = async (accountId) => {
  const res = await fetch(`http://localhost:8080/api/transactions?accountId=${accountId}`);
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json(); // returns array of TransactionDto
};


// Transfer money from one account to another
export const transferMoney = async ({ fromAccountId, toAccountId, amount, note }) => {
  const res = await fetch("http://localhost:8080/api/transactions/transfer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fromAccountId, toAccountId, amount, note })
  });

  if (!res.ok) throw new Error("Transfer failed");
  return true; // backend returns empty or some confirmation
};


// Create new account for a user
// Create a new account for a user with initial balance
export const createAccount = async (userId, initialBalance) => {
  const res = await fetch(`http://localhost:8080/api/accounts/user/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ balance: initialBalance }) // send initial balance
  });

  if (!res.ok) throw new Error("Failed to create account");
  return res.json(); // returns the new account details
};

