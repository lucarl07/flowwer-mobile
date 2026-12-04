// Resumo de saldo, gráficos e metas da tela de início!
// Monta o resumo a partir das rotas que já existem no back-end.

import { categoryTotals } from "@/utils/categoryTotals";
import { fromCentavos, type Centavos, type Reais } from "@/utils/money";
import { buscarCategorias } from "./categories.api";
import {
  buscarEvolucaoSaldo,
  buscarSaldo,
  buscarTodasMovimentacoes,
} from "./transactions.api";

export type Resumo = {
  saldoAtual: Reais;
  totalReceitas: Reais;
  totalDespesas: Reais;
  gastosPorCategoria: {
    categoria: string;
    total: Reais;
    percentual: number; // 0 a 100
  }[];
  evolucaoMensal: {
    mes: string;
    saldo: Reais;
    receita: Reais;
    despesa: Reais;
  }[];
};

const MESES = [
  "jan.", "fev.", "mar.", "abr.", "mai.", "jun.",
  "jul.", "ago.", "set.", "out.", "nov.", "dez.",
];

const emReais = (centavos: number) => fromCentavos(centavos as Centavos);

// "2026-07" -> "jul."
const nomeDoMes = (yyyyMm: string) =>
  MESES[Number(yyyyMm.slice(5, 7)) - 1] ?? yyyyMm;

export async function buscarResumoDashboard(): Promise<Resumo> {
  // as 4 chamadas rodam ao mesmo tempo
  const [saldo, evolucao, movimentacoes, categorias] = await Promise.all([
    buscarSaldo(),
    buscarEvolucaoSaldo(6),
    buscarTodasMovimentacoes(),
    buscarCategorias(),
  ]);

  // gastos do mês atual, só de saída
  const agora = new Date();
  const mes = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, "0")}`;
  const totais = categoryTotals(
    movimentacoes.filter((m) => m.tipo === "SAIDA"),
    mes,
  );

  return {
    saldoAtual: emReais(saldo.saldo),
    totalReceitas: emReais(saldo.totalEntradas),
    totalDespesas: emReais(saldo.totalSaidas),

    gastosPorCategoria: categorias
      .map((cat) => {
        const { amount, percentage } = totais.forCategory(cat.id);
        return {
          categoria: cat.nome,
          total: emReais(amount),
          percentual: percentage,
        };
      })
      .filter((g) => g.total > 0), // esconde categorias sem gasto

    evolucaoMensal: evolucao.map((e) => ({
      mes: nomeDoMes(e.mes),
      saldo: emReais(e.saldo),
      receita: emReais(e.receita),
      despesa: emReais(e.despesa),
    })),
  };
}