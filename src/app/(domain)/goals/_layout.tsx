import { Stack } from "expo-router";

import { GoalsProvider } from "../../../components/goals/GoalsContext";
import { COLORS } from "../../../utils/ui";

export default function GoalsLayout() {
  return (
    <GoalsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.darkgreen },
          headerTintColor: COLORS.beige,
          contentStyle: { backgroundColor: COLORS.darkgreen },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="create" options={{ title: "Criar meta" }} />
        <Stack.Screen name="edit/[goalId]" options={{ title: "Editar meta" }} />
      </Stack>
    </GoalsProvider>
  );
}
