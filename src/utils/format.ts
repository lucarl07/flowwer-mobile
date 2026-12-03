/**
 * Formata valores numéricos em porcentagens.
 *
 * @param value - O valor a ser convertido.
 */
export function formatPercent(value: number): string {
  return `${value.toFixed(1).replace(".", ",")}%`;
}

