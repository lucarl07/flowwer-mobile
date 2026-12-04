import { useLocalSearchParams } from "expo-router";
import { CategoryForm } from "@/components/CategoryScreens";
export default function EditCategory() { const { categoryId } = useLocalSearchParams<{ categoryId: string }>(); return <CategoryForm id={Number(categoryId)} />; }
