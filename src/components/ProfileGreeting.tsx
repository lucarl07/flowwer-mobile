import type { UseQueryResult } from "@tanstack/react-query";
import { Pressable, Text, View } from "react-native";
import { colors, styles } from "./FlowwerUI";

export function ProfileGreeting({
  profile,
}: {
  profile: UseQueryResult<{ nome: string }, Error>;
}) {
  if (profile.isFetching || profile.isPending) {
    return <Text style={styles.title}>Carregando perfil...</Text>;
  }
  if (profile.isError || !profile.data?.nome) {
    return (
      <View style={{ alignItems: "center", marginVertical: 16 }}>
        <Text style={{ color: colors.cream, textAlign: "center" }}>
          Não foi possível carregar o perfil.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => void profile.refetch()}
        >
          <Text style={{ color: colors.pink, padding: 8 }}>
            Tentar novamente
          </Text>
        </Pressable>
      </View>
    );
  }
  return <Text style={styles.title}>Olá, {profile.data.nome}!</Text>;
}
