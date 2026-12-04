import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { COLORS } from "../../utils/ui";

export type MetaForm = {
  nome: string;
  valorAtual: string;
  valorTotal: string;
};

export type MetaDados = {
  nome: string;
  valorAtual: number;
  valorTotal: number;
};

const formatar = (valor: number): string => {
  const [int, dec] = valor.toFixed(2).split(".");
  return `${int.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${dec}`;
};

export const FORM_VAZIO: MetaForm = {
  nome: "",
  valorAtual: "",
  valorTotal: "",
};

type Props = {
  inicial?: MetaForm;
  valorGuardadoAtual?: number;
  textoSalvar?: string;
  onSalvar: (dados: MetaDados) => void;
  onCancelar: () => void;
};

export default function GoalForm({
  inicial = FORM_VAZIO,
  valorGuardadoAtual,
  textoSalvar = "Salvar",
  onSalvar,
  onCancelar,
}: Props) {
  const [form, setForm] = useState<MetaForm>(inicial);
  const [erro, setErro] = useState("");
  const edicao = valorGuardadoAtual !== undefined;

  const atualizar = (campo: keyof MetaForm, valor: string) =>
    setForm((anterior) => ({ ...anterior, [campo]: valor }));

  const enviar = () => {
    const nome = form.nome.trim();
    const valorInformado = Number(form.valorAtual.replace(",", ".") || 0);
    const valorTotal = Number(form.valorTotal.replace(",", "."));

    if (!nome) return setErro("Informe o nome da meta.");
    if (!Number.isFinite(valorTotal) || valorTotal <= 0)
      return setErro("O valor da meta deve ser maior que zero.");
    if (!Number.isFinite(valorInformado) || valorInformado < 0)
      return setErro(
        edicao
          ? "O valor a adicionar não pode ser negativo."
          : "O valor guardado não pode ser negativo.",
      );

    const valorAtual = edicao
      ? (valorGuardadoAtual as number) + valorInformado
      : valorInformado;

    setErro("");
    onSalvar({ nome, valorAtual, valorTotal });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Campo label="Nome">
            <TextInput
              style={styles.input}
              value={form.nome}
              onChangeText={(t) => atualizar("nome", t)}
              autoFocus
            />
          </Campo>

          {edicao ? (
            <>
              <Campo label="Valor guardado atual">
                <Text style={styles.somenteLeitura}>
                  R$ {formatar(valorGuardadoAtual as number)}
                </Text>
              </Campo>

              <Campo label="Adicionar valor guardado">
                <TextInput
                  style={styles.input}
                  value={form.valorAtual}
                  onChangeText={(t) => atualizar("valorAtual", t)}
                  keyboardType="decimal-pad"
                  placeholder="0,00"
                />
              </Campo>
            </>
          ) : (
            <Campo label="Valor guardado">
              <TextInput
                style={styles.input}
                value={form.valorAtual}
                onChangeText={(t) => atualizar("valorAtual", t)}
                keyboardType="decimal-pad"
              />
            </Campo>
          )}

          <Campo label="Valor da meta">
            <TextInput
              style={styles.input}
              value={form.valorTotal}
              onChangeText={(t) => atualizar("valorTotal", t)}
              keyboardType="decimal-pad"
            />
          </Campo>

          {erro ? <Text style={styles.erro}>{erro}</Text> : null}

          <View style={styles.acoes}>
            <Pressable style={styles.btnSecundario} onPress={onCancelar}>
              <Text style={styles.btnSecundarioTxt}>Cancelar</Text>
            </Pressable>
            <Pressable style={styles.btnPrimario} onPress={enviar}>
              <Text style={styles.btnPrimarioTxt}>{textoSalvar}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Campo({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 12 },
  card: {
    backgroundColor: COLORS.beige,
    borderRadius: 12,
    padding: 24,
    gap: 14,
  },
  campo: { gap: 4 },
  label: { fontSize: 14, color: COLORS.darkgreen },
  input: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.darkgreen,
    borderRadius: 8,
    backgroundColor: "#fffdf0",
    fontSize: 15,
    color: COLORS.darkgreen,
  },
  somenteLeitura: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.06)",
    fontSize: 15,
    color: COLORS.darkgreen,
  },
  erro: { fontSize: 13, color: "#a12626" },
  acoes: { flexDirection: "row", justifyContent: "flex-end", gap: 8 },
  btnSecundario: {
    borderWidth: 1,
    borderColor: COLORS.darkgreen,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  btnSecundarioTxt: { fontSize: 14, color: COLORS.darkgreen },
  btnPrimario: {
    backgroundColor: COLORS.pink,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 28,
  },
  btnPrimarioTxt: { fontSize: 14, color: COLORS.darkgreen },
});
