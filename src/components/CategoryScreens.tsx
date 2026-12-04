import { useCallback, useState } from "react";
import { Alert, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Picker } from "@react-native-picker/picker";
import {
  atualizarCategoria,
  buscarCategoria,
  criarCategoria,
  excluirCategoria,
} from "@/api/categories.api";
import {
  Action,
  colors,
  Field,
  IconButton,
  Message,
  Shell,
  styles,
} from "./FlowwerUI";
import { errorText, money, useFlowwerData } from "./FlowwerData";
import { buscarTodasMovimentacoes } from "@/api/transactions.api";
import { categoryTotals } from "@/utils/categoryTotals";

export function CategoryList() {
  const router = useRouter();
  const { categories, transactions, profile } = useFlowwerData();
  const refetchCategories = categories.refetch;
  const refetchTransactions = transactions.refetch;
  useFocusEffect(
    useCallback(() => {
      void refetchCategories();
      void refetchTransactions();
    }, [refetchCategories, refetchTransactions]),
  );
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const totals = categoryTotals(transactions.data ?? [], month);
  return (
    <Shell>
      <Text style={styles.title}>
        Olá{profile.data?.nome ? `, ${profile.data.nome}` : ""}!
      </Text>
      <View style={{ alignItems: "center", marginBottom: 22 }}>
        <Action
          title="+ Nova categoria"
          pink
          onPress={() => router.push("/categories/create")}
        />
      </View>
      {categories.isPending || transactions.isPending ? (
        <Message message="Carregando categorias..." />
      ) : categories.error || transactions.error ? (
        <Message
          message={errorText(categories.error || transactions.error)}
          retry={() => {
            void categories.refetch();
            void transactions.refetch();
          }}
        />
      ) : (
        <View style={{ paddingHorizontal: 20 }}>
          <Text
            style={{
              color: colors.cream,
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            Movimentações do mês atual
          </Text>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {categories.data?.map((c) => {
              const { amount, percentage } = totals.forCategory(c.id);
              return (
                <View
                  key={c.id}
                  style={[
                    styles.card,
                    {
                      width: "47%",
                      minHeight: 135,
                      marginBottom: 18,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                  ]}
                >
                  <View style={{ position: "absolute", right: 8, top: 8 }}>
                    <IconButton
                      label={`Editar ${c.nome}`}
                      source={require("../../assets/icons/edicao/editar.png")}
                      onPress={() =>
                        router.push({
                          pathname: "/categories/edit/[categoryId]",
                          params: { categoryId: String(c.id) },
                        })
                      }
                    />
                  </View>
                  <Text style={[styles.text, { textAlign: "center" }]}>
                    {c.nome}
                  </Text>
                  <Text style={styles.text}>{money(amount)}</Text>
                  <Text style={styles.text}>
                    {percentage.toLocaleString("pt-BR", {
                      maximumFractionDigits: 1,
                    })}
                    %
                  </Text>
                </View>
              );
            })}
          </View>
          {categories.data?.length === 0 && (
            <Text style={{ color: colors.cream, textAlign: "center" }}>
              Nenhuma categoria cadastrada.
            </Text>
          )}
        </View>
      )}
    </Shell>
  );
}

export function CategoryForm({ id }: { id?: number }) {
  const router = useRouter();
  const client = useQueryClient();
  const [nameInput, setName] = useState<string>();
  const [typeInput, setType] = useState<"SAIDA" | "ENTRADA">();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const existing = useQuery({
    queryKey: ["categoria", id],
    queryFn: () => buscarCategoria(id!),
    enabled: id !== undefined && Number.isSafeInteger(id) && id > 0,
  });
  const movements = useQuery({
    queryKey: ["movimentacoes"],
    queryFn: buscarTodasMovimentacoes,
    enabled: id !== undefined && Number.isSafeInteger(id) && id > 0,
  });
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const summary = categoryTotals(movements.data ?? [], month).forCategory(
    id ?? 0,
  );
  const name = nameInput ?? existing.data?.nome ?? "";
  const type = typeInput ?? existing.data?.tipo ?? "SAIDA";
  const save = async () => {
    if (busy) return;
    if (!name.trim()) {
      setError("Informe o nome da categoria.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (id !== undefined)
        await atualizarCategoria(id, { nome: name.trim(), tipo: type });
      else await criarCategoria({ nome: name.trim(), tipo: type });
      await Promise.all([
        client.invalidateQueries({ queryKey: ["categorias"] }),
        client.invalidateQueries({ queryKey: ["categoria", id] }),
      ]);
      router.back();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };
  const remove = () =>
    Alert.alert(
      "Excluir categoria",
      "Deseja excluir esta categoria? Categorias vinculadas podem ser recusadas pelo servidor.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            if (!id || busy) return;
            setBusy(true);
            try {
              await excluirCategoria(id);
              await client.invalidateQueries({ queryKey: ["categorias"] });
              router.back();
            } catch (e) {
              setError(errorText(e));
            } finally {
              setBusy(false);
            }
          },
        },
      ],
    );
  return (
    <Shell>
      {id !== undefined && (!Number.isSafeInteger(id) || id <= 0) ? (
        <Message message="Categoria inválida." />
      ) : existing.isLoading ? (
        <Message message="Carregando categoria..." />
      ) : existing.error ? (
        <Message
          message={errorText(existing.error)}
          retry={() => void existing.refetch()}
        />
      ) : (
        <View style={{ marginTop: 55 }}>
          <View
            style={[
              styles.card,
              {
                marginHorizontal: 55,
                minHeight: 165,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 8,
                zIndex: 1,
              },
            ]}
          >
            <Text
              style={[styles.text, { fontFamily: "Buenard", fontSize: 23 }]}
            >
              {name || "Nova categoria"}
            </Text>
            <Text style={[styles.text, { fontSize: 16 }]}>
              {id === undefined
                ? money(0)
                : movements.isPending
                  ? "Carregando..."
                  : movements.error
                    ? "Resumo indisponível"
                    : money(summary.amount)}
            </Text>
            {(id === undefined || movements.data) && (
              <Text style={styles.text}>
                {summary.percentage.toLocaleString("pt-BR", {
                  maximumFractionDigits: 1,
                })}
                %
              </Text>
            )}
          </View>
          <View
            style={[
              styles.creamPanel,
              {
                marginTop: -80,
                paddingTop: 100,
                minHeight: 350,
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
              },
            ]}
          >
            <Field
              label="Nome da categoria"
              value={name}
              onChangeText={setName}
              maxLength={255}
            />
            <Text style={styles.label}>Tipo</Text>
            <View style={styles.input}>
              <Picker selectedValue={type} onValueChange={setType}>
                <Picker.Item label="Gasto" value="SAIDA" />
                <Picker.Item label="Ganho" value="ENTRADA" />
              </Picker>
            </View>
            {!!error && <Text style={styles.error}>{error}</Text>}
            <View
              style={[
                styles.row,
                { justifyContent: "center", gap: 10, marginTop: 20 },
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
            {id !== undefined && (
              <View style={{ alignItems: "center", marginTop: 24 }}>
                <Action
                  title="Excluir categoria"
                  pink
                  onPress={remove}
                  disabled={busy}
                />
              </View>
            )}
          </View>
        </View>
      )}
    </Shell>
  );
}
