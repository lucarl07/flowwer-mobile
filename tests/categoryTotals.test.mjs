import assert from "node:assert/strict";
import test from "node:test";
import { QueryClient, QueryObserver } from "@tanstack/react-query";
import { categoryTotals } from "../src/utils/categoryTotals.ts";
import { refreshTransactions } from "../src/utils/transactionsCache.ts";
import { formatCurrency, fromCentavos } from "../src/utils/money.ts";

const movement = (
  id,
  categoriaId,
  valor,
  tipo = "SAIDA",
  dataMovimentacao = "2026-12-10",
) => ({ id, categoriaId, valor, tipo, dataMovimentacao });

test("soma receitas e despesas e calcula os percentuais do mês", () => {
  const summary = categoryTotals(
    [
      movement(1, 1, 180000, "ENTRADA"),
      movement(2, 2, 60000),
      movement(3, 3, 30000),
      movement(4, 4, 30000),
      movement(5, 1, 50000, "SAIDA", "2026-11-30"),
    ],
    "2026-12",
  );
  assert.equal(summary.totalMovements, 300000);
  assert.deepEqual(summary.forCategory(1), { amount: 180000, percentage: 60 });
  assert.deepEqual(summary.forCategory(2), { amount: 60000, percentage: 20 });
  assert.deepEqual(summary.forCategory(3), { amount: 30000, percentage: 10 });
  assert.deepEqual(summary.forCategory(4), { amount: 30000, percentage: 10 });
  assert.equal(
    formatCurrency(fromCentavos(summary.forCategory(1).amount)).replace(
      /\s/g,
      " ",
    ),
    "R$ 1.800,00",
  );
});

test("mesma categoria soma receitas e despesas em valores absolutos", () => {
  const summary = categoryTotals(
    [
      movement(1, 1, 10000, "ENTRADA"),
      movement(2, 1, -5000),
      movement(3, 2, 15000),
    ],
    "2026-12",
  );
  assert.equal(summary.totalMovements, 30000);
  assert.deepEqual(summary.forCategory(1), { amount: 15000, percentage: 50 });
  assert.deepEqual(summary.forCategory(2), { amount: 15000, percentage: 50 });
});

test("ausência de movimentações retorna zero sem divisão por zero", () => {
  const summary = categoryTotals([], "2026-12");
  assert.equal(summary.totalMovements, 0);
  assert.deepEqual(summary.forCategory(1), { amount: 0, percentage: 0 });
  assert.deepEqual(categoryTotals([movement(1, 1, 0, "ENTRADA")], "2026-12").forCategory(1), { amount: 0, percentage: 0 });
});

test("criação, edição e exclusão atualizam o cache e os totais", async () => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  let server = [movement(1, 1, 20000, "ENTRADA"), movement(2, 2, 15000)];
  const observer = new QueryObserver(client, {
    queryKey: ["movimentacoes"],
    queryFn: async () => server.map((item) => ({ ...item })),
  });
  const unsubscribe = observer.subscribe(() => {});
  try {
    await observer.refetch();
    server = [...server, movement(3, 1, 15000)];
    await refreshTransactions(client);
    let summary = categoryTotals(
      client.getQueryData(["movimentacoes"]),
      "2026-12",
    );
    assert.equal(summary.totalMovements, 50000);
    assert.deepEqual(summary.forCategory(1), { amount: 35000, percentage: 70 });

    server = server.map((item) =>
      item.id === 1 ? { ...item, categoriaId: 2, valor: 25000 } : item,
    );
    client.setQueryData(["movimentacao", 1], movement(1, 1, 20000, "ENTRADA"));
    await refreshTransactions(client, 1);
    assert.equal(client.getQueryState(["movimentacao", 1]).isInvalidated, true);
    summary = categoryTotals(client.getQueryData(["movimentacoes"]), "2026-12");
    assert.equal(summary.totalMovements, 55000);
    assert.equal(summary.forCategory(1).amount, 15000);
    assert.equal(summary.forCategory(2).amount, 40000);

    server = server.filter((item) => item.id !== 2);
    await refreshTransactions(client, 2);
    summary = categoryTotals(client.getQueryData(["movimentacoes"]), "2026-12");
    assert.equal(summary.totalMovements, 40000);
    assert.equal(summary.forCategory(2).amount, 25000);
    assert.equal(summary.forCategory(1).percentage, 37.5);
  } finally {
    unsubscribe();
    client.clear();
  }
});
