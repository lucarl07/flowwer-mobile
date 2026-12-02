import { Tabs } from "expo-router";
import { Image } from "react-native";

import { ICONS } from "@/utils/ui";
import FlowwerTabBar from "@/components/ui/FlowwerTabBar";

const icon = (source: number) =>
  ({ focused }: { focused: boolean }) => (
    <Image
      source={source}
      resizeMode="contain"
      style={{ width: focused ? 30 : 28, height: focused ? 30 : 28 }}
    />
  )

export default function DomainLayout() {
  return (
    <Tabs 
      // @ts-expect-error: Inconsistência insana de tipos que, honestamente, não vale a 
      // pena perder meu tempo com isso. Se um dia eu resolver, eu tiro esse comentário.
      tabBar={(props) => <FlowwerTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ 
        title: "Visão Geral", 
        tabBarIcon: icon(ICONS.home),
      }} />
      <Tabs.Screen name="transactions" options={{ 
        title: "Movimentações",
        tabBarIcon: icon(ICONS.movimentacoes),
      }} />
      <Tabs.Screen name="categories" options={{
        title: "Categorias",
        tabBarIcon: icon(ICONS.categorias),
      }} />
      <Tabs.Screen name="goals" options={{
        title: "Metas",
        tabBarIcon: icon(ICONS.metas),
      }} />
    </Tabs>
  );
}
