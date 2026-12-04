import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DASHBOARD_KEY } from "./useDashboard";

import {
  adicionarAporte,
  buscarMetas,
  criarMeta,
  editarMeta,
  excluirMeta,
} from "../api/goals.api";

export type Meta = {
  id: number;
  nome: string;
  valorAtual: number;
  valorTotal: number;
};

const METAS_KEY = ["metas"];

export function useMetas() {
  return useQuery({
    queryKey: METAS_KEY,
    queryFn: buscarMetas,
    // centavos -> reais e snake_case -> camelCase
    select: (lista): Meta[] =>
      lista.map((m) => ({
        id: m.id,
        nome: m.nome,
        valorTotal: m.valorAlvo / 100,
        valorAtual: (m.valorAtual ?? 0) / 100,
      })),
  });
}

export function useCriarMeta() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (p: { nome: string; valorTotal: number }) =>
      criarMeta({ nome: p.nome, valorAlvo: Math.round(p.valorTotal * 100) }),
    onSuccess: () => {
      console.log('funfou')
      queryClient.invalidateQueries({ queryKey: METAS_KEY });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEY });
    },
  });
}

export function useEditarMeta() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (p: { id: number; nome: string; valorTotal: number }) =>
      editarMeta(p.id, {
        nome: p.nome,
        valorAlvo: Math.round(p.valorTotal * 100),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: METAS_KEY });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEY });
    },
  });
}

export function useExcluirMeta() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => excluirMeta(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: METAS_KEY });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEY });
    },
  });
}

export function useAdicionarAporte() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (p: { metaId: number; valor: number }) =>
      adicionarAporte(p.metaId, Math.round(p.valor * 100)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: METAS_KEY });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEY });
    },
  });
}