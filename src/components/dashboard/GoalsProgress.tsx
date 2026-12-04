import { StyleSheet, Text, View } from "react-native";

import Card from "./Card";
import { COLORS } from "../../utils/ui";
import { formatCurrency, Reais } from "@/utils/money";

export type Goal = {
  id: number;
  nome: string;
  atual: Reais;
  alvo: Reais;
};

type GoalsProgressProps = {
  goals: Goal[];
};

export default function GoalsProgress({ goals }: GoalsProgressProps) {
  return (
    <Card title="Minhas metas">
      <View style={styles.list}>
        {goals.map((goal) => {
          const progress = Math.min((goal.atual / goal.alvo) * 100, 100);
          return (
            <View key={goal.id} style={styles.item}>
              <Text style={styles.text}>{goal.nome}</Text>
              <View
                style={styles.track}
                accessibilityRole="progressbar"
                accessibilityLabel={`Progresso da meta ${goal.nome}`}
                accessibilityValue={{
                  min: 0,
                  max: goal.alvo,
                  now: goal.atual,
                }}
              >
                <View style={[styles.fill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.text}>
                {formatCurrency(goal.atual)}/{formatCurrency(goal.alvo)}
              </Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  item: { flexDirection: "row", alignItems: "center", gap: 12 },
  text: { fontSize: 12, color: COLORS.darkgreen },
  track: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    backgroundColor: COLORS.darkgreen,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: COLORS.pink,
  },
});
