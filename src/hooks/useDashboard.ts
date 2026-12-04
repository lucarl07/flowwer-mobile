import { useQuery } from "@tanstack/react-query";

import { buscarResumoDashboard } from "../api/dashboard.api";

export type Resumo = {
  saldoAtual: number;
  totalReceitas: number;
  totalDespesas: number;
  gastosPorCategoria: {
    categoria: string;
    total: number;
    percentual: number;
  }[];
  evolucaoMensal: {
    mes: string;
    saldo: number;
    receita: number;
    despesa: number;
  }[];
};

export const DASHBOARD_KEY = ["dashboard"];

export function useDashboard() {
  return useQuery({
    queryKey: DASHBOARD_KEY,
    queryFn: buscarResumoDashboard,
    // centavos -> reais e snake_case -> camelCase
    select: (r): Resumo => ({
      saldoAtual: r.saldo_atual / 100,
      totalReceitas: r.total_receitas / 100,
      totalDespesas: r.total_despesas / 100,
      gastosPorCategoria: r.gastos_por_categoria.map((g) => ({
        categoria: g.categoria,
        total: g.total / 100,
        percentual: g.percentual, // já é porcentagem, não divide
      })),
      evolucaoMensal: r.evolucao_mensal.map((e) => ({
        mes: e.mes,
        saldo: e.saldo / 100,
        receita: e.receita / 100,
        despesa: e.despesa / 100,
      })),
    }),
  });
}