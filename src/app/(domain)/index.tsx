import { Image, ScrollView, StyleSheet, Text, View } from "react-native";



import CategoryPieChart, { type CategoryDatum } from "../../components/dashboard/CategoryPieChart";
import GoalsProgress, { type Goal } from "../../components/dashboard/GoalsProgress";
import MonthlyLineChart, { type MonthlyDatum } from "../../components/dashboard/MonthlyLineChart";
import SummaryCard from "../../components/dashboard/SummaryCard";
import { colors } from "../../utils/ui";

// dados de exemplo
const userName = "Usuário";

const summary = { balance: 750, expenses: 750, income: 1550 };

const monthlyData: MonthlyDatum[] = [
  { month: "jan.", balance: 12, expense: 10, income: 8 },
  { month: "fev.", balance: 14, expense: 12, income: 9 },
  { month: "mar.", balance: 15, expense: 16, income: 13 },
  { month: "abr.", balance: 18, expense: 17, income: 15 },
  { month: "mai.", balance: 24, expense: 20, income: 16 },
];

const categoryData: CategoryDatum[] = [
  { name: "Alimentação", value: 35.7, fill: "#ffb3ba" },
  { name: "Transporte", value: 35.7, fill: "#bcdc84" },
  { name: "Moradia", value: 21.4, fill: "#0f2e22" },
  { name: "Lazer", value: 7.1, fill: "#f8f5d0" },
];

const goals: Goal[] = [{ id: 1, name: "Viagem", current: 100, target: 900 }];

export default function Index() {
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>Olá, {userName}!</Text>
          <Text style={styles.greetingSubtitle}>
            Aqui está um pequeno resumo das suas despesas desse mês
          </Text>
        </View>

        <View style={styles.summary}>
          <SummaryCard
            icon={iconWallet}
            iconAlt="Ícone de carteira"
            variant="balance"
            label="Saldo atual"
            value={summary.balance}
          />
          <SummaryCard
            icon={iconArrowDown}
            iconAlt="Ícone de seta para baixo"
            variant="expenses"
            label="Despesas"
            value={summary.expenses}
          />
          <SummaryCard
            icon={iconArrowUp}
            iconAlt="Ícone de seta para cima"
            variant="income"
            label="Receita"
            value={summary.income}
          />
        </View>

        <MonthlyLineChart data={monthlyData} />
        <CategoryPieChart data={categoryData} />
        <GoalsProgress goals={goals} />

        <View style={styles.logoWrapper}>
          <Image
            source={imgFlowwerLogoPink}
            accessibilityLabel="Logo rosa do Flowwer"
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </ScrollView>

      {/* Flor acima dos cards, fixa no topo direito */}
      <Image
        source={imgFlowerTopRight}
        accessibilityElementsHidden
        importantForAccessibility="no"
        pointerEvents="none"
        style={styles.flowerTopRight}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.greenDark },
  content: {
    gap: 20,
    paddingTop: 96, // espaço para o header/status bar; ajuste ou use useSafeAreaInsets
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  flowerTopRight: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 144,
    height: 144,
    zIndex: 2,
  },
  greeting: { zIndex: 1 },
  greetingTitle: {
    color: colors.cream,
    fontSize: 32,
    fontWeight: "600",
    lineHeight: 35,
  },
  greetingSubtitle: {
    color: colors.cream,
    fontSize: 18,
    marginTop: 4,
    paddingRight: 100, // evita sobrepor a flor
  },
  summary: { gap: 20, zIndex: 1 },
  logoWrapper: { alignItems: "center", justifyContent: "center" },
  logo: { height: 112, width: "100%" },
});
