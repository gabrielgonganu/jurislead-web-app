const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3333";

export async function apiFetch(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  const hasBody = response.status !== 204;
  const data = hasBody ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.message || "Erro ao conectar com a API.");
  }

  return data;
}