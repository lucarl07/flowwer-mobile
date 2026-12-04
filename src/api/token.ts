import * as SecureStore from "expo-secure-store";
import { useSyncExternalStore } from "react";
import queryClient from "@/api/client";

const TOKEN_KEY = "flowwer.token";

let token: string | null | undefined; // undefined = ainda não lido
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
  if (token === undefined) {
    const salvo = await SecureStore.getItemAsync(TOKEN_KEY).catch(() => null);
    // não sobrescreve se houve login/logout durante a leitura
    if (token === undefined) setToken(salvo);
  }
  return token ?? null;
}

export async function saveToken(novoToken: string) {
  await SecureStore.setItemAsync(TOKEN_KEY, novoToken);
  setToken(novoToken);
}

export async function clearToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
  setToken(null);
  queryClient.clear();
}

export function useAuthStatus() {
  return useSyncExternalStore(subscribe, () => {
    if (token === undefined) return "loading";
    return token ? "signedIn" : "signedOut";
  });
}
