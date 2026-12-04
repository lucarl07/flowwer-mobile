import { Tabs, usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  FlowwerTabBackground,
  FlowwerTabIcon,
} from "@/components/FlowwerTabBar";

export default function DomainLayout() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const flowwerBar =
    pathname === "/transactions" ||
    pathname.startsWith("/transactions/") ||
    pathname === "/categories" ||
    pathname.startsWith("/categories/");
  return (
    <Tabs
      screenOptions={
        flowwerBar
          ? {
              headerShown: false,
              tabBarShowLabel: false,
              tabBarStyle: {
                height: 66 + insets.bottom,
                paddingTop: 4,
                backgroundColor: "transparent",
                borderTopWidth: 0,
                elevation: 0,
              },
              tabBarBackground: () => <FlowwerTabBackground />,
            }
          : { headerShown: false }
      }
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          ...(flowwerBar
            ? {
                tabBarIcon: ({ focused }) => (
                  <FlowwerTabIcon
                    focused={focused}
                    source={require("../../../assets/icons/barrafixa/home.png")}
                  />
                ),
              }
            : {}),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Movimentações",
          ...(flowwerBar
            ? {
                tabBarIcon: ({ focused }) => (
                  <FlowwerTabIcon
                    focused={focused}
                    source={require("../../../assets/icons/barrafixa/movimentacoes.png")}
                  />
                ),
              }
            : {}),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: "Categorias",
          ...(flowwerBar
            ? {
                tabBarIcon: ({ focused }) => (
                  <FlowwerTabIcon
                    focused={focused}
                    source={require("../../../assets/icons/barrafixa/categorias.png")}
                  />
                ),
              }
            : {}),
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: "Metas",
          ...(flowwerBar
            ? {
                tabBarIcon: ({ focused }) => (
                  <FlowwerTabIcon
                    focused={focused}
                    source={require("../../../assets/icons/barrafixa/metas.png")}
                  />
                ),
              }
            : {}),
        }}
      />
    </Tabs>
  );
}
