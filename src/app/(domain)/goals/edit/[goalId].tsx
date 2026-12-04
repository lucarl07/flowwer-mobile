import { useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";

import GoalForm from "../../../../components/goals/GoalForm";
import {
  useAdicionarAporte,
  useEditarMeta,
  useMetas,
} from "../../../../hooks/useMetas";
import { COLORS } from "../../../../utils/ui";

export default function EditGoal() {
  const router = useRouter();
  const { goalId } = useLocalSearchParams<{ goalId: string }>();

  const { data: metas = [], isLoading } = useMetas();
  const { mutateAsync: editar } = useEditarMeta();
  const { mutateAsync: aportar } = useAdicionarAporte();

  const meta = metas.find((m) => m.id === Number(goalId));

  if (isLoading) {
    return (
      <View style={styles.vazio}>
        <ActivityIndicator color={COLORS.beige} />
      </View>
    );
  }

  if (!meta) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.vazioTxt}>Meta não encontrada.</Text>
      </View>
    );
  }

  return (
    <GoalForm
      valorGuardadoAtual={meta.valorAtual}
      inicial={{
        nome: meta.nome,
        valorAtual: "", // campo "adicionar valor" começa vazio
        valorTotal: String(meta.valorTotal),
      }}
      onSalvar={async (dados) => {
        try {
          // 1) atualiza nome e valor alvo
          await editar({
            id: meta.id,
            nome: dados.nome,
            valorTotal: dados.valorTotal,
          });

          // 2) o formulário entrega o NOVO TOTAL; o aporte é a diferença
          const aporte =
            Math.round((dados.valorAtual - meta.valorAtual) * 100) / 100;
          if (aporte > 0) {
            await aportar({ metaId: meta.id, valor: aporte });
          }

          router.back();
        } catch {
          Alert.alert("Erro", "Não foi possível salvar a meta. Tente novamente.");
        }
      }}
      onCancelar={() => router.back()}
    />
  );
}

const styles = StyleSheet.create({
  vazio: { flex: 1, alignItems: "center", justifyContent: "center" },
  vazioTxt: { color: COLORS.beige, fontSize: 16 },
});
