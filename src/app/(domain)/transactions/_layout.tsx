import { Stack } from "expo-router";

export default function TransactionsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen 
        name="index" 
        options={{
          headerShown: false, 
        }} 
      />
      <Stack.Screen 
        name="create" 
        options={{
          title: "Criar movimentação", headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="edit/[transactionId]" 
        options={{
          title: "Editar movimentação", headerShown: false,
        }} 
      />
    </Stack>
  );
}
