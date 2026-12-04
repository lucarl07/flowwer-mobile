export interface CategoryMovement {
  categoriaId: number;
  tipo: "ENTRADA" | "SAIDA";
  valor: number;
  dataMovimentacao: string;
}

export function categoryTotals(
  movements: readonly CategoryMovement[],
  month: string,
) {
  const amounts = new Map<number, number>();
  let totalMovements = 0;
  for (const movement of movements) {
    if (movement.dataMovimentacao.slice(0, 7) !== month) continue;
    const value = Math.abs(movement.valor);
    totalMovements += value;
    amounts.set(
      movement.categoriaId,
      (amounts.get(movement.categoriaId) ?? 0) + value,
    );
  }
  return {
    totalMovements,
    forCategory(categoryId: number) {
      const amount = amounts.get(categoryId) ?? 0;
      return {
        amount,
        percentage: totalMovements === 0 ? 0 : (amount * 100) / totalMovements,
      };
    },
  };
}
