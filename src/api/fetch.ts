// O mensageiro central que usa fetch e envia o token!
import * as SecureStore from "expo-secure-store";

const API_URL = "http://10.0.2.2:8080/api"; // ATENÇÃO! mudar para o banco hospedado!

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  // Pega o token de login salvo no navegador (se existir)
  const token = await SecureStore.getItemAsync("flowwer_token"); // agora é async

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Erro ao comunicar com o servidor");
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}