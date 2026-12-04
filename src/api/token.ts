import { useSyncExternalStore } from "react";

// TEMPORÁRIO: em memória, trocar por expo-secure-store depois
let token: string | null = null;
const listeners = new Set<() => void>();

function setToken(novoToken: string | null) {
  token = novoToken;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function getToken() {
  return token;
}

export async function saveToken(novoToken: string) {
  setToken(novoToken);
}

export async function clearToken() {
  setToken(null);
}

export function useIsAuthenticated() {
  return useSyncExternalStore(subscribe, () => token !== null);
}
