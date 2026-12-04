import { useLocalSearchParams } from "expo-router";
import { TransactionForm } from "@/components/TransactionForm";
export default function EditTransaction() { const { transactionId } = useLocalSearchParams<{ transactionId: string }>(); return <TransactionForm id={Number(transactionId)} />; }
