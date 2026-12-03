import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const iconSaldo = require("../../../assets/icons/edicao/saldoatual.png");
const iconDespesa = require("../../../assets/icons/edicao/despesas.png");
const iconReceita = require("../../../assets/icons/edicao/receita.png");
const imgFlower = require("../../../assets/images/flor.png");
const imgFlowwerLogo = require("../../../assets/images/logoflor.png");

import CategoryPieChart, {
  type CategoryDatum,
} from "../../components/dashboard/CategoryPieChart";
import GoalsProgress, {
  type Goal,
} from "../../components/dashboard/GoalsProgress";
import MonthlyLineChart, {
  type MonthlyDatum,
} from "../../components/dashboard/MonthlyLineChart";
import SummaryCard from "../../components/dashboard/SummaryCard";
import { COLORS } from "../../utils/ui";

// pegar nome do usuário
const userName = "Usuário";

const summary = { saldo: 750, despesas: 750, receita: 1550 };

// pegar da api
const monthlyData: MonthlyDatum[] = [
  { mes: "jan.", saldo: 12, despesa: 10, receita: 8 },
  { mes: "fev.", saldo: 14, despesa: 12, receita: 9 },
  { mes: "mar.", saldo: 15, despesa: 16, receita: 13 },
  { mes: "abr.", saldo: 18, despesa: 17, receita: 15 },
  { mes: "mai.", saldo: 24, despesa: 20, receita: 16 },
];

const categoryData: CategoryDatum[] = [
  { nome: "Alimentação", valor: 35.7, cor: "#ffb3ba" },
  { nome: "Transporte", valor: 35.7, cor: "#bcdc84" },
  { nome: "Moradia", valor: 21.4, cor: "#0f2e22" },
  { nome: "Lazer", valor: 7.1, cor: "#f8f5d0" },
];

const goals: Goal[] = [{ id: 1, nome: "Viagem", atual: 100, alvo: 900 }];

export default function Dashboard() {
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={imgFlower}
          accessibilityElementsHidden
          importantForAccessibility="no"
          pointerEvents="none"
          style={styles.imgFlower}
          resizeMode="contain"
        />

        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>Olá, {userName}!</Text>
          <Text style={styles.greetingSubtitle}>
            Aqui está um pequeno resumo das suas despesas desse mês
          </Text>
        </View>

        <View style={styles.summary}>
          <SummaryCard
            icon={iconSaldo}
            iconAlt="Ícone de carteira"
            variant="saldo"
            label="Saldo atual"
            value={summary.saldo}
          />
          <SummaryCard
            icon={iconDespesa}
            iconAlt="Ícone de seta para baixo"
            variant="despesas"
            label="Despesas"
            value={summary.despesas}
          />
          <SummaryCard
            icon={iconReceita}
            iconAlt="Ícone de seta para cima"
            variant="receita"
            label="Receita"
            value={summary.receita}
          />
        </View>

        <MonthlyLineChart data={monthlyData} />
        <CategoryPieChart data={categoryData} />
        <GoalsProgress goals={goals} />

        <View style={styles.logoWrapper}>
          <Image
            source={imgFlowwerLogo}
            accessibilityLabel="Logo rosa do Flowwer"
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.darkgreen },
  content: {
    gap: 20,
    paddingTop: 96,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  imgFlower: {
    position: "absolute",
    top: -18,
    right: -180,
    width: 344,
    height: 344,
    zIndex: 1,
    transform: [{ rotate: "180deg" }],
  },
  greeting: { zIndex: 1 },
  greetingTitle: {
    color: COLORS.beige,
    fontSize: 32,
    fontWeight: "600",
    lineHeight: 35,
  },
  greetingSubtitle: {
    color: COLORS.beige,
    fontSize: 18,
    marginTop: 4,
    paddingRight: 100, // evita sobrepor a flor
  },
  summary: { gap: 20, zIndex: 1 },
  logoWrapper: { alignItems: "center", justifyContent: "center" },
  logo: { height: 112, width: "100%" },
});
