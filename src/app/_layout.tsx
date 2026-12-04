import { QueryClientProvider } from "@tanstack/react-query";
import { SplashScreen, Stack } from "expo-router";

import queryClient from "@/api/client";
import { getToken, useAuthStatus } from "@/api/token";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const status = useAuthStatus()
  const isUserAuthenticated = status === "signedIn";

  useEffect(() => {
    getToken();
  }, []);

  useEffect(() => {
    if (status !== "loading") SplashScreen.hide();
  }, [status]);

  if (status === "loading") return null;

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Caso o usuário NÃO esteja logado: */}
        <Stack.Protected guard={!isUserAuthenticated}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        
        {/* Caso o usuário esteja logado: */}
        <Stack.Protected guard={isUserAuthenticated}>
          <Stack.Screen name="(domain)" />
        </Stack.Protected>
      </Stack>
    </QueryClientProvider>
  );
}
