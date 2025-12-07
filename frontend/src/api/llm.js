export const API_BASE = import.meta.env.VITE_BACKEND_URL;
console.log("API URL:", `${API_BASE}/api/v1/query`);
export const fetchAnswer = async (question, token) => {
  const res = await fetch(`${API_BASE}/api/v1/query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ question })
  });

  return res.json();
};