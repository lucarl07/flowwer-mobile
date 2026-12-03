import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Meta = {
  id: number;
  nome: string;
  valorAtual: number;
  valorTotal: number;
};

export type MetaDados = Omit<Meta, "id">;

type GoalsContextValue = {
  metas: Meta[];
  adicionar: (dados: MetaDados) => void;
  atualizar: (id: number, dados: MetaDados) => void;
  excluir: (id: number) => void;
};

const GoalsContext = createContext<GoalsContextValue | null>(null);

// TODO: subtituir pelos dados da api
const INICIAIS: Meta[] = [
  { id: 1, nome: "Viagem", valorAtual: 100, valorTotal: 900 },
  { id: 2, nome: "Notebook", valorAtual: 450, valorTotal: 3000 },
  { id: 3, nome: "Reserva", valorAtual: 800, valorTotal: 1000 },
];

export function GoalsProvider({ children }: { children: ReactNode }) {
  const [metas, setMetas] = useState<Meta[]>(INICIAIS);

  const adicionar = useCallback((dados: MetaDados) => {
    setMetas((lista) => [...lista, { id: Date.now(), ...dados }]);
  }, []);

  const atualizar = useCallback((id: number, dados: MetaDados) => {
    setMetas((lista) =>
      lista.map((m) => (m.id === id ? { ...m, ...dados } : m)),
    );
  }, []);

  const excluir = useCallback((id: number) => {
    setMetas((lista) => lista.filter((m) => m.id !== id));
  }, []);

  const value = useMemo(
    () => ({ metas, adicionar, atualizar, excluir }),
    [metas, adicionar, atualizar, excluir],
  );

  return (
    <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
  );
}

export function useGoals() {
  const ctx = useContext(GoalsContext);
  if (!ctx)
    throw new Error("useGoals deve ser usado dentro de <GoalsProvider>");
  return ctx;
}
