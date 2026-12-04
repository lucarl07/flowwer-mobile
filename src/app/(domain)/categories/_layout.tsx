import { Stack } from "expo-router";

export default function CategoriesLayout() {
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
          title: "Criar categoria", headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="edit/[categoryId]" 
        options={{
          title: "Editar categoria", headerShown: false,
        }} 
      />
    </Stack>
  );
}
