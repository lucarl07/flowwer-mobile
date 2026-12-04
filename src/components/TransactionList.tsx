import { useCallback, useState } from "react";
import { Alert, Image, Pressable, Text, View } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { Picker } from "@react-native-picker/picker";
import { excluirMovimentacao } from "@/api/transactions.api";
import { formatMonthYear, parseISODate } from "@/utils/dates";
import {
  Action,
  colors,
  IconButton,
  Message,
  Shell,
  styles,
} from "./FlowwerUI";
import { errorText, money, useFlowwerData } from "./FlowwerData";
import { refreshTransactions } from "@/utils/transactionsCache";

export function TransactionList() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { transactions, categories, profile } = useFlowwerData();
  const [month, setMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [category, setCategory] = useState("all");
  const [tag, setTag] = useState("all");
  const [deleting, setDeleting] = useState(false);
  const refetchTransactions = transactions.refetch;
  const refetchCategories = categories.refetch;
  useFocusEffect(
    useCallback(() => {
      void refetchTransactions();
      void refetchCategories();
    }, [refetchTransactions, refetchCategories]),
  );
  const all = transactions.data || [];
  const selected = all.filter(
    (item) =>
      item.dataMovimentacao.slice(0, 7) ===
      `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`,
  );
  const filtered = selected.filter(
    (item) =>
      (category === "all" || item.categoriaId === Number(category)) &&
      (tag === "all" ||
        (tag === "none" ? item.tagId == null : item.tagId === Number(tag))),
  );
  const total = (type: "ENTRADA" | "SAIDA") =>
    selected
      .filter((item) => item.tipo === type)
      .reduce((sum, item) => sum + item.valor, 0);
  const balance = all.reduce(
    (sum, item) => sum + (item.tipo === "ENTRADA" ? item.valor : -item.valor),
    0,
  );
  const tagIds = [
    ...new Set(
      selected
        .map((item) => item.tagId)
        .filter((id): id is number => id != null),
    ),
  ];
  const remove = (id: number) =>
    Alert.alert("Excluir movimentação", "Deseja excluir esta movimentação?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          if (deleting) return;
          setDeleting(true);
          try {
            await excluirMovimentacao(id);
            await refreshTransactions(queryClient, id);
          } catch (error) {
            Alert.alert("Não foi possível excluir", errorText(error));
          } finally {
            setDeleting(false);
          }
        },
      },
    ]);
  return (
    <Shell>
      <Text style={styles.title}>
        Olá{profile.data?.nome ? `, ${profile.data.nome}` : ""}!
      </Text>
      {transactions.isPending || categories.isPending ? (
        <Message message="Carregando movimentações..." />
      ) : transactions.error || categories.error ? (
        <Message
          message={errorText(transactions.error || categories.error)}
          retry={() => {
            void transactions.refetch();
            void categories.refetch();
          }}
        />
      ) : (
        <>
          <View style={{ paddingHorizontal: 24, gap: 12 }}>
            <View style={[styles.card, styles.row, { gap: 15 }]}>
              <View
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 29,
                  backgroundColor: colors.pink,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  source={require("../../assets/icons/edicao/saldoatual.png")}
                  style={{ width: 32, height: 32 }}
                  resizeMode="contain"
                />
              </View>
              <View>
                <Text style={styles.text}>Saldo atual</Text>
                <Text
                  style={[styles.text, { fontSize: 26, fontFamily: "Buenard" }]}
                >
                  {money(balance)}
                </Text>
              </View>
            </View>
            <View style={[styles.row, { gap: 10 }]}>
              {(
                [
                  [
                    "Despesas",
                    total("SAIDA"),
                    require("../../assets/icons/edicao/despesas.png"),
                    colors.blue,
                  ],
                  [
                    "Receitas",
                    total("ENTRADA"),
                    require("../../assets/icons/edicao/receita.png"),
                    colors.lime,
                  ],
                ] as const
              ).map(([label, value, icon, background]) => (
                <View
                  key={label}
                  style={[
                    styles.card,
                    styles.row,
                    { flex: 1, gap: 7, padding: 10 },
                  ]}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: background,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Image
                      source={icon}
                      style={{ width: 24, height: 24 }}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={{ flexShrink: 1 }}>
                    <Text style={styles.text}>{label}</Text>
                    <Text
                      style={[
                        styles.text,
                        { fontFamily: "Buenard", fontSize: 16 },
                      ]}
                    >
                      {money(value)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
          <View style={[styles.creamPanel, { marginTop: 18, minHeight: 240 }]}>
            <View
              style={[styles.row, { justifyContent: "space-between", gap: 8 }]}
            >
              <Pressable
                accessibilityLabel="Mês anterior"
                onPress={() =>
                  setMonth(
                    new Date(month.getFullYear(), month.getMonth() - 1, 1),
                  )
                }
              >
                <Text style={styles.text}>‹</Text>
              </Pressable>
              <Text style={styles.text}>{formatMonthYear(month)}</Text>
              <Pressable
                accessibilityLabel="Próximo mês"
                onPress={() =>
                  setMonth(
                    new Date(month.getFullYear(), month.getMonth() + 1, 1),
                  )
                }
              >
                <Text style={styles.text}>›</Text>
              </Pressable>
              <Action
                title="+ registrar"
                pink
                onPress={() => router.push("/transactions/create")}
              />
            </View>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Picker selectedValue={category} onValueChange={setCategory}>
                  <Picker.Item label="Categorias" value="all" />
                  {categories.data?.map((c) => (
                    <Picker.Item
                      key={c.id}
                      label={c.nome}
                      value={String(c.id)}
                    />
                  ))}
                </Picker>
              </View>
              <View style={{ flex: 1 }}>
                <Picker selectedValue={tag} onValueChange={setTag}>
                  <Picker.Item label="Tags" value="all" />
                  <Picker.Item label="Sem tag" value="none" />
                  {tagIds.map((id) => (
                    <Picker.Item
                      key={id}
                      label={`Tag #${id}`}
                      value={String(id)}
                    />
                  ))}
                </Picker>
              </View>
            </View>
            {filtered.length === 0 && (
              <Text style={styles.text}>
                Nenhuma movimentação neste período.
              </Text>
            )}
            {filtered.map((item) => {
              const date = parseISODate(item.dataMovimentacao);
              return (
                <View
                  key={item.id}
                  style={[
                    styles.row,
                    {
                      borderTopWidth: 1,
                      borderColor: "#c5c6ab",
                      paddingVertical: 10,
                      gap: 8,
                    },
                  ]}
                >
                  <Text style={[styles.text, { width: 34 }]}>
                    {date
                      ? `${date.getDate()}\n${date.toLocaleString("pt-BR", { month: "short" })}`
                      : ""}
                  </Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.text}>
                      {item.descricao || "Sem descrição"}
                    </Text>
                    <Text style={[styles.text, { fontSize: 11 }]}>
                      {categories.data?.find((c) => c.id === item.categoriaId)
                        ?.nome || "Categoria indisponível"}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.text,
                      {
                        backgroundColor:
                          item.tipo === "SAIDA" ? colors.blue : colors.pink,
                        color:
                          item.tipo === "SAIDA" ? colors.cream : colors.green,
                        borderRadius: 10,
                        paddingHorizontal: 6,
                        fontSize: 11,
                      },
                    ]}
                  >
                    {item.tipo === "SAIDA" ? "gasto" : "ganho"}
                  </Text>
                  <Text style={[styles.text, { fontSize: 12 }]}>
                    {money(item.valor)}
                  </Text>
                  <IconButton
                    label="Editar movimentação"
                    source={require("../../assets/icons/edicao/editar.png")}
                    onPress={() =>
                      router.push({
                        pathname: "/transactions/edit/[transactionId]",
                        params: { transactionId: String(item.id) },
                      })
                    }
                  />
                  <IconButton
                    label="Excluir movimentação"
                    source={require("../../assets/icons/edicao/deletar.png")}
                    onPress={() => remove(item.id)}
                  />
                </View>
              );
            })}
          </View>
        </>
      )}
    </Shell>
  );
}
