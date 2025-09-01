const API_URL = "http://localhost:8080/api/auth";

// ---- API CALLS ----
export async function register(name, email, password) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  if (!res.ok) throw new Error("Registration failed");
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}

// ---- TOKEN HELPERS ----
export function saveToken(token) {
  localStorage.setItem("token", token);
}

export function getToken() {
  return localStorage.getItem("token");
}

export function logout() {
  localStorage.removeItem("token");
}

export function isLoggedIn() {
  return !!getToken();
}
export const saveAuth = (token, role, userId) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
  localStorage.setItem("userId", userId);
};

export const getAuth = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userIdStr = localStorage.getItem("userId");

  const userId = userIdStr ? Number(userIdStr) : null; // NaN becomes null
  console.log("getAuth(): token", token, "role", role, "userId", userId);

  return { token, role, userId };
};


export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userId");
};


const getRoleFromToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role; // 'ADMIN' or 'USER'
  } catch {
    return null;
  }
};

