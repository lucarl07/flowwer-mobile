import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import GoalForm from "../../../../components/goals/GoalForm";
import { useGoals } from "../../../../components/goals/GoalsContext";
import { COLORS } from "../../../../utils/ui";

export default function EditGoal() {
  const router = useRouter();
  const { goalId } = useLocalSearchParams<{ goalId: string }>();
  const { metas, atualizar } = useGoals();

  const meta = metas.find((m) => m.id === Number(goalId));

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
      onSalvar={(dados) => {
        atualizar(meta.id, dados);
        router.back();
      }}
      onCancelar={() => router.back()}
    />
  );
}

const styles = StyleSheet.create({
  vazio: { flex: 1, alignItems: "center", justifyContent: "center" },
  vazioTxt: { color: COLORS.beige, fontSize: 16 },
});
