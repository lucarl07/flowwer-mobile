import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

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
import { useDashboard } from "../../hooks/useDashboard";
import { useMetas } from "../../hooks/useMetas";
import { toReais } from "../../utils/money";
import { COLORS } from "../../utils/ui";

// pegar nome do usuário (migrar junto com o login)
const userName = "Usuário";

// cores das fatias (a API não manda cor)
const CORES = [COLORS.pink, COLORS.lightgreen, COLORS.darkgreen, COLORS.beige];

export default function Dashboard() {
  const { data: resumo, isLoading, isError, refetch } = useDashboard();
  const { data: metas = [] } = useMetas();

  if (isLoading) {
    return (
      <View style={[styles.page, styles.centro]}>
        <ActivityIndicator color={COLORS.beige} />
      </View>
    );
  }

  if (isError || !resumo) {
    return (
      <View style={[styles.page, styles.centro]}>
        <Text style={styles.erroTxt}>Não foi possível carregar o resumo.</Text>
        <Pressable style={styles.btnRetry} onPress={() => refetch()}>
          <Text style={styles.btnRetryTxt}>Tentar de novo</Text>
        </Pressable>
      </View>
    );
  }

  const summary = {
    saldo: toReais(resumo.saldoAtual),
    despesas: toReais(resumo.totalDespesas),
    receita: toReais(resumo.totalReceitas),
  };

  const monthlyData: MonthlyDatum[] = resumo.evolucaoMensal.map((e) => ({
    mes: e.mes,
    saldo: e.saldo,
    despesa: e.despesa,
    receita: e.receita,
  }));

  const categoryData: CategoryDatum[] = resumo.gastosPorCategoria.map(
    (g, i) => ({
      nome: g.categoria,
      valor: g.percentual,
      cor: CORES[i % CORES.length],
    }),
  );

  const goals: Goal[] = metas.map((m) => ({
    id: m.id,
    nome: m.nome,
    atual: toReais(m.valorAtual),
    alvo: toReais(m.valorTotal),
  }));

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

  // novos (carregando e erro)
  centro: { alignItems: "center", justifyContent: "center", gap: 12 },
  erroTxt: { color: COLORS.beige, fontSize: 16 },
  btnRetry: {
    backgroundColor: COLORS.pink,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  btnRetryTxt: { fontSize: 14, color: COLORS.darkgreen },
});
