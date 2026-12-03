import {
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

import Card from "./Card";
import { COLORS } from "../../utils/ui";
import { formatCurrency, Reais } from "@/utils/money";

type Variant = "saldo" | "despesas" | "receita";

type SummaryCardProps = {
  icon: ImageSourcePropType;
  iconAlt: string;
  variant: Variant;
  label: string;
  value: Reais;
};

const variantColor: Record<Variant, string> = {
  saldo: COLORS.pink,
  despesas: COLORS.blue,
  receita: COLORS.lightgreen,
};

export default function SummaryCard({
  icon,
  iconAlt,
  variant,
  label,
  value,
}: SummaryCardProps) {
  return (
    <Card style={styles.card}>
      <View style={[styles.icon, { backgroundColor: variantColor[variant] }]}>
        <Image
          source={icon}
          accessibilityLabel={iconAlt}
          style={styles.iconImg}
          resizeMode="contain"
        />
      </View>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{formatCurrency(value)}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  icon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  iconImg: { width: 32, height: 32 },
  label: { fontSize: 16, color: COLORS.darkgreen },
  value: {
    fontSize: 28,
    lineHeight: 31,
    fontWeight: "700",
    color: COLORS.darkgreen,
  },
});
