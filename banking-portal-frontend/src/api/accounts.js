import { getAuthHeader } from "../utils/authHelpers";

export async function fetchAccounts() {
  const res = await fetch("http://localhost:8080/admin/accounts", {
    headers: { ...getAuthHeader() },
  });
  return await res.json();
}
