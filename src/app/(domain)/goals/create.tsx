import { useRouter } from "expo-router";

import GoalForm from "../../../components/goals/GoalForm";
import { useGoals } from "../../../components/goals/GoalsContext";

export default function CreateGoal() {
  const router = useRouter();
  const { adicionar } = useGoals();

  return (
    <GoalForm
      onSalvar={(dados: any) => {
        adicionar(dados);
        router.back();
      }}
      onCancelar={() => router.back()}
    />
  );
}
