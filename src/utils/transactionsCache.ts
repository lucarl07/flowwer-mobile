import type { QueryClient } from "@tanstack/react-query";

export async function refreshTransactions(client: QueryClient, id?: number) {
  await Promise.all([
    client.invalidateQueries({ queryKey: ["movimentacoes"] }),
    ...(id === undefined
      ? []
      : [client.invalidateQueries({ queryKey: ["movimentacao", id] })]),
  ]);
}
