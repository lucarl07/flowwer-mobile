import { clearToken, getToken } from "./token";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // TEMPORÁRIO: apagar depois de descobrir o problema
  const copia = response.clone();
  console.log(
    "RESPOSTA:",
    endpoint,
    response.status,
    response.headers.get("content-type"),
    (await copia.text()).slice(0, 300),
  );

  if (!response.ok) {
  const errorData = await response.json().catch(() => ({}));
  console.log("ERRO API:", response.status, endpoint, errorData);
  throw new Error(
    errorData.message || `Erro ${response.status} ao comunicar com o servidor`,
  );
}

  if (response.status === 401 && token) {
    await clearToken();
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}
