import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { buscarCategorias } from "@/api/categories.api";
import {
  atualizarMovimentacao,
  buscarMovimentacao,
  criarMovimentacao,
} from "@/api/transactions.api";
import { formatDate, parseISODate, toISODate } from "@/utils/dates";
import { fromCentavos, parseCurrency, toCentavos } from "@/utils/money";
import { Action, colors, Field, Message, Shell, styles } from "./FlowwerUI";
import { errorText } from "./FlowwerData";
import { refreshTransactions } from "@/utils/transactionsCache";

export function TransactionForm({ id }: { id?: number }) {
  const router = useRouter();
  const client = useQueryClient();
  const categories = useQuery({
    queryKey: ["categorias"],
    queryFn: buscarCategorias,
  });
  const existing = useQuery({
    queryKey: ["movimentacao", id],
    queryFn: () => buscarMovimentacao(id!),
    enabled: id !== undefined && Number.isSafeInteger(id) && id > 0,
  });
  const [descriptionInput, setDescription] = useState<string>();
  const [valueInput, setValue] = useState<string>();
  const [categoryInput, setCategory] = useState<string>();
  const [typeInput, setType] = useState<"SAIDA" | "ENTRADA">();
  const [dateInput, setDate] = useState<string>();
  const [showDate, setShowDate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const description = descriptionInput ?? existing.data?.descricao ?? "";
  const value =
    valueInput ??
    (existing.data
      ? fromCentavos(existing.data.valor).toFixed(2).replace(".", ",")
      : "");
  const category =
    categoryInput ?? (existing.data ? String(existing.data.categoriaId) : "");
  const type = typeInput ?? existing.data?.tipo ?? "SAIDA";
  const date =
    dateInput ?? existing.data?.dataMovimentacao ?? toISODate(new Date());
  const tagId = existing.data?.tagId ?? null;
  const save = async () => {
    if (busy) return;
    const amount = parseCurrency(value);
    const parsedDate = parseISODate(date);
    if (!amount || amount <= 0 || !Number.isSafeInteger(toCentavos(amount))) {
      setError("Informe um valor válido maior que zero.");
      return;
    }
    if (!categories.data?.some((c) => c.id === Number(category))) {
      setError("Selecione uma categoria válida.");
      return;
    }
    if (!parsedDate || parsedDate > new Date()) {
      setError("Informe uma data válida que não seja futura.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const data = {
        categoriaId: Number(category),
        tagId,
        tipo: type,
        valor: toCentavos(amount),
        descricao: description.trim() || null,
        dataMovimentacao: date,
      };
      if (id !== undefined) await atualizarMovimentacao(id, data);
      else await criarMovimentacao(data);
      await refreshTransactions(client, id);
      router.back();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Shell>
      {id !== undefined && (!Number.isSafeInteger(id) || id <= 0) ? (
        <Message message="Movimentação inválida." />
      ) : categories.isPending || existing.isLoading ? (
        <Message message="Carregando formulário..." />
      ) : categories.error || existing.error ? (
        <Message
          message={errorText(categories.error || existing.error)}
          retry={() => {
            void categories.refetch();
            if (id) void existing.refetch();
          }}
        />
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={[styles.creamPanel, { marginTop: 42 }]}>
            <Field
              label="Descrição"
              value={description}
              onChangeText={setDescription}
              maxLength={255}
              placeholder="Descrição"
            />
            <Field
              label="Valor"
              value={value}
              onChangeText={setValue}
              keyboardType="decimal-pad"
              placeholder="0,00"
            />
            <Text style={styles.label}>Categoria</Text>
            <View style={styles.input}>
              <Picker selectedValue={category} onValueChange={setCategory}>
                <Picker.Item label="Selecione uma categoria" value="" />
                {categories.data?.map((c) => (
                  <Picker.Item key={c.id} label={c.nome} value={String(c.id)} />
                ))}
              </Picker>
            </View>
            <View style={[styles.row, { alignItems: "flex-start", gap: 10 }]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Tipo</Text>
                <View
                  style={[
                    styles.input,
                    {
                      paddingHorizontal: 0,
                      paddingVertical: 0,
                      overflow: "hidden",
                    },
                  ]}
                >
                  <Picker selectedValue={type} onValueChange={setType}>
                    <Picker.Item label="Gasto" value="SAIDA" />
                    <Picker.Item label="Ganho" value="ENTRADA" />
                  </Picker>
                </View>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Data</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Selecionar data"
                  onPress={() => setShowDate(true)}
                  style={[
                    styles.input,
                    {
                      minHeight: 50,
                      justifyContent: "center",
                      alignItems: "center",
                    },
                  ]}
                >
                  <Text style={[styles.text, { fontFamily: "Buenard" }]}>
                    {parseISODate(date)
                      ? formatDate(parseISODate(date)!)
                      : "Selecionar data"}
                  </Text>
                </Pressable>
              </View>
            </View>
            {showDate && (
              <DateTimePicker
                value={parseISODate(date) || new Date()}
                maximumDate={new Date()}
                onChange={(_, chosen) => {
                  if (Platform.OS !== "ios") setShowDate(false);
                  if (chosen) setDate(toISODate(chosen));
                }}
              />
            )}
            {Platform.OS === "ios" && showDate && (
              <Action title="Concluído" onPress={() => setShowDate(false)} />
            )}
            <Text style={styles.label}>Repetir</Text>
            <View
              accessibilityRole="button"
              accessibilityState={{ disabled: true }}
              accessibilityLabel="Repetição indisponível"
              style={{
                alignSelf: "flex-start",
                borderWidth: 2,
                borderStyle: "dashed",
                borderColor: "#c4c3a9",
                borderRadius: 22,
                backgroundColor: colors.input,
                paddingVertical: 5,
                paddingHorizontal: 16,
              }}
            >
              <Text
                style={[
                  styles.text,
                  { color: "#888875", fontFamily: "Buenard" },
                ]}
              >
                mês ﹀
              </Text>
            </View>
            <Text style={[styles.text, { fontSize: 11, marginTop: 4 }]}>
              Repetição indisponível no momento.
            </Text>
            {!!error && <Text style={styles.error}>{error}</Text>}
            <View
              style={[
                styles.row,
                { justifyContent: "center", gap: 10, marginTop: 22 },
              ]}
            >
              <Action
                title="Cancelar"
                pink
                onPress={() => router.back()}
                disabled={busy}
              />
              <Action
                title={busy ? "Salvando..." : "Salvar"}
                onPress={() => void save()}
                disabled={busy}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      )}
    </Shell>
  );
}
