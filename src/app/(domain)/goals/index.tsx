import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useExcluirMeta, useMetas, type Meta } from "../../../hooks/useMetas";
import { COLORS } from "../../../utils/ui";

const iconEditar = require("../../../../assets/icons/edicao/editar.png");
const iconDeletar = require("../../../../assets/icons/edicao/deletar.png");

const formatar = (valor: number): string => {
  const [int, dec] = valor.toFixed(2).split(".");
  return `${int.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${dec}`;
};

export default function GoalsIndex() {
  const router = useRouter();
  const insets = useSafeAreaInsets();  

  const {
    data: metas = [],
    isLoading,
    isRefetching,
    isError,
    error,
    refetch,
  } = useMetas();

  // recarrega toda vez que a aba de metas ganha foco
  useFocusEffect(
    useCallback(() => {
      void refetch();
    }, [refetch]),
  );

  const { mutate: excluir } = useExcluirMeta();

  const confirmarExclusao = (meta: Meta) =>
    Alert.alert("Excluir meta", `Deseja excluir a meta "${meta.nome}"?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () =>
          excluir(meta.id, {
            onError: () =>
              Alert.alert("Erro", "Não foi possível excluir a meta."),
          }),
      },
    ]);

  return (
    <View style={[styles.page, { paddingTop: insets.top + 12 }]}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Minhas metas</Text>
          <Pressable
            style={styles.btnNova}
            onPress={() => router.push("/goals/create")}
          >
            <Text style={styles.btnNovaTxt}>+ Nova meta</Text>
          </Pressable>
        </View>

        <FlatList
          data={metas}
          refreshing={isRefetching}
          onRefresh={refetch}
          keyExtractor={(m) => String(m.id)}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            isLoading ? (
              <Text style={styles.vazio}>Carregando...</Text>
            ) : (
              <Text style={styles.vazio}>
                {isError
                  ? `Erro ao carregar: ${error.message}`
                  : "Nenhuma meta cadastrada. Toque em “+ Nova meta” para começar."}
              </Text>
            )
          }
          renderItem={({ item: meta }) => {
            const percentual = 
              meta.valorTotal > 0
                ? Math.min(100, (meta.valorAtual / meta.valorTotal) * 100)
                : 0;

            return (
              <View style={styles.meta}>
                <View style={styles.linhaTopo}>
                  <Text style={styles.nome} numberOfLines={1}>
                    {meta.nome}
                  </Text>
                  <Text style={styles.valor}>
                    {formatar(meta.valorAtual)}/{formatar(meta.valorTotal)}
                  </Text>
                  <View style={styles.acoes}>
                    <Pressable
                      style={[
                        styles.btnIcone,
                        { backgroundColor: COLORS.pink },
                      ]}
                      accessibilityLabel={`Editar meta ${meta.nome}`}
                      onPress={() =>
                        router.push({
                          pathname: "/goals/edit/[goalId]",
                          params: { goalId: String(meta.id) },
                        })
                      }
                    >
                      <Image
                        source={iconEditar}
                        style={styles.icone}
                        resizeMode="contain"
                      />
                    </Pressable>
                    <Pressable
                      style={[
                        styles.btnIcone,
                        { backgroundColor: COLORS.darkgreen },
                      ]}
                      accessibilityLabel={`Excluir meta ${meta.nome}`}
                      onPress={() => confirmarExclusao(meta)}
                    >
                      <Image
                        source={iconDeletar}
                        style={styles.icone}
                        resizeMode="contain"
                      />
                    </Pressable>
                  </View>
                </View>

                <View
                  style={styles.barra}
                  accessibilityRole="progressbar"
                  accessibilityLabel={`Progresso da meta ${meta.nome}`}
                  accessibilityValue={{
                    min: 0,
                    max: 100,
                    now: Math.round(percentual),
                  }}
                >
                  <View
                    style={[
                      styles.barraPreenchida,
                      { width: `${percentual}%` },
                    ]}
                  />
                </View>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.darkgreen,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.beige,
    borderRadius: 12,
    paddingVertical: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  titulo: { fontSize: 20, fontWeight: "500", color: COLORS.darkgreen },
  btnNova: {
    backgroundColor: COLORS.pink,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  btnNovaTxt: { fontSize: 14, color: COLORS.darkgreen },
  lista: { gap: 6 },
  meta: {
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.04)",
    elevation: 1,
  },
  linhaTopo: { flexDirection: "row", alignItems: "center", gap: 12 },
  nome: { flex: 1, fontSize: 15, color: COLORS.darkgreen },
  valor: { fontSize: 13, color: COLORS.darkgreen },
  acoes: { flexDirection: "row", gap: 8 },
  btnIcone: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  icone: { width: 14, height: 14 },
  barra: {
    height: 12,
    borderRadius: 999,
    backgroundColor: COLORS.pink,
    overflow: "hidden",
  },
  barraPreenchida: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: COLORS.darkgreen,
  },
  vazio: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    fontSize: 14,
    opacity: 0.7,
    color: COLORS.darkgreen,
  },
});
