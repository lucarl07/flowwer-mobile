import { useQuery } from "@tanstack/react-query";

import { buscarResumoDashboard, type Resumo } from "../api/dashboard.api";

export type { Resumo };

export const DASHBOARD_KEY = ["dashboard"];

export function useDashboard() {
  return useQuery({
    queryKey: DASHBOARD_KEY,
    queryFn: buscarResumoDashboard,
  });
}