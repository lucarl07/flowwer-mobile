import { useRouter } from "expo-router";
import { Alert } from "react-native";

import GoalForm from "../../../components/goals/GoalForm";
import { useAdicionarAporte, useCriarMeta } from "../../../hooks/useMetas";

export default function CreateGoal() {
  const router = useRouter();
  const { mutateAsync: criar } = useCriarMeta();
  const { mutateAsync: aportar } = useAdicionarAporte();

  return (
    <GoalForm
      onSalvar={async (dados) => {
        try {
          // 1) cria a meta
          const nova = await criar({
            nome: dados.nome,
            valorTotal: dados.valorTotal,
          });

          // 2) se já guardou algum valor, registra como aporte
          if (dados.valorAtual > 0) {
            await aportar({ metaId: nova.id, valor: dados.valorAtual });
          }

          router.back();
        } catch (e) {
          console.log("ERRO AO CRIAR META:", e);
          Alert.alert(
            "Erro",
            e instanceof Error ? e.message : "Erro desconhecido",
          );
        }
      }}
      onCancelar={() => router.back()}
    />
  );
}
