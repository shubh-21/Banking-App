const API_BASE = "http://localhost:8080/api/admin";

const getAuthHeaders = () => ({
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("token")}`,
});

// --- Users ---
export async function listUsers() {
  const res = await fetch(`${API_BASE}/users`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch users");
  return await res.json();
}

export async function createUser(newUser) {
  try {
  const response = await fetch("http://localhost:8080/api/admin/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newUser),
  });

  const data = await response.json();

  if (response.ok) {
    console.log("User created:", data);
    return { success: true, user: data };
  } else {
    return { success: false, message: data.message || "Failed to create user" };
  }
} catch (error) {
  console.error(error);
  return { success: false, message: "Server error. Try again later." };
}


}

export async function updateUserRole(id, role) {
  const res = await fetch(`${API_BASE}/users/${id}/role?role=${role}`, {
    method: "PUT",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to update user role");
  return await res.json();
}

export async function deleteUser(id) {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to delete user");
  return true;
}

// --- Accounts ---
export async function listAccounts() {
  const res = await fetch(`${API_BASE}/accounts`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch accounts");
  return await res.json();
}

// --- Transactions ---
export async function listTransactions() {
  const res = await fetch(`${API_BASE}/transactions`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return await res.json();
}
