// Listar metas, criar meta e adicionar aportes!

import { apiFetch } from "./fetch";

export interface Aporte {
  id: number;
  valor: number; // em centavos
  dataAporte: string;
}

export interface Meta {
  id: number;
  nome: string;
  valorAlvo: number; // em centavos
  valorAtual?: number; // soma dos aportes vinda do back-end
  dataLimite?: string;
  aportes?: Aporte[];
}

export async function buscarMetas() {
  const pagina = await apiFetch<Meta[]>("/metas");
  return pagina.content
}

export function criarMeta(dados: { nome: string; valorAlvo: number }) {
  console.log(dados)
  return apiFetch<Meta>("/metas", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export function adicionarAporte(metaId: number, valor: number) {
  return apiFetch<Aporte>(`/metas/${metaId}/aportes`, {
    method: "POST",
    body: JSON.stringify({ valor }), // em centavos
  });
}

export function excluirMeta(metaId: number) {
  return apiFetch<void>(`/metas/${metaId}`, { method: "DELETE" });
}

export function editarMeta(
  metaId: number,
  dados: { nome: string; valorAlvo: number },
) {
  return apiFetch<Meta>(`/metas/${metaId}`, {
    method: "PUT",
    body: JSON.stringify(dados),
  });
}