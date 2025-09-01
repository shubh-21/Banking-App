const API_URL = "http://localhost:8080/api";

// Get accounts for logged-in user
export const getMyAccounts = async (userId) => {
  const res = await fetch(`${API_URL}/accounts/user/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch accounts");
  return res.json();
};

// Get transactions for a specific account
export const getMyTransactions = async (accountId) => {
  const res = await fetch(`${API_URL}/transactions?accountId=${accountId}`);
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json();
};

// Transfer funds
export const makeTransfer = async (fromAccountId, toAccountId, amount) => {
  const res = await fetch(`${API_URL}/transactions/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fromAccountId, toAccountId, amount }),
  });
  if (!res.ok) throw new Error("Transfer failed");
  return true;
};
