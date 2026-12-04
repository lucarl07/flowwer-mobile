import { Tabs } from "expo-router";
import { Image } from "react-native";
import FlowwerTabBar from "@/components/ui/FlowwerTabBar";
import { ICONS } from "@/utils/ui";

const icon = (source: number) =>
  function TabIcon({ size }: { size: number }) {
    return (
      <Image
        source={source}
        resizeMode="contain"
        style={{ width: size, height: size }}
      />
    );
  };

export default function DomainLayout() {
  return (
    <Tabs
      tabBar={(props) => <FlowwerTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Visão Geral", tabBarIcon: icon(ICONS.home) }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Movimentações",
          tabBarIcon: icon(ICONS.movimentacoes),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{ title: "Categorias", tabBarIcon: icon(ICONS.categorias) }}
      />
      <Tabs.Screen
        name="goals"
        options={{ title: "Metas", tabBarIcon: icon(ICONS.metas) }}
      />
    </Tabs>
  );
}
