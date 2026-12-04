import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/api/fetch";
import { buscarCategorias } from "@/api/categories.api";
import { buscarTodasMovimentacoes } from "@/api/transactions.api";
import { formatCurrency, fromCentavos, Centavos } from "@/utils/money";

export const money = (value: number) =>
  formatCurrency(fromCentavos(value as Centavos));
export const errorText = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "Não foi possível concluir a operação.";
export function useFlowwerData() {
  const transactions = useQuery({
    queryKey: ["movimentacoes"],
    queryFn: buscarTodasMovimentacoes,
  });
  const categories = useQuery({
    queryKey: ["categorias"],
    queryFn: buscarCategorias,
  });
  const profile = useQuery({
    queryKey: ["perfil"],
    queryFn: () => apiFetch<{ nome: string }>("/usuarios/me"),
    retry: false,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
  return { transactions, categories, profile };
}
