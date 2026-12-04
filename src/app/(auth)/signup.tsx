import { useState } from "react";
import { Link, useRouter } from "expo-router";
import { useFonts } from "expo-font";
import { useMutation } from "@tanstack/react-query";
import Svg, { Circle, Rect } from "react-native-svg";
import { 
  ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, Pressable, 
  ScrollView, StatusBar, StyleSheet, Text, TextInput, 
  useWindowDimensions, View, 
} from "react-native";

import { COLORS } from "../../utils/ui";
import { cadastrarUsuario } from "@/api/auth.api";

const logo = require("../../../assets/images/logo.png");
const flor = require("../../../assets/images/flor.png");
const flores = require("../../../assets/images/flores.png");

const DARKGREEN_35 = `${COLORS.darkgreen}59`;
const DARKGREEN_60 = `${COLORS.darkgreen}99`;
const BUENARD = "Buenard";
const PLAYWRITE = "Playwrite";

const TOP_ROTATION = 180;
const MIN_PASSWORD = 6;

function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default function Signup() {
  const router = useRouter()
  const { width, height } = useWindowDimensions();

  const [fontsLoaded] = useFonts({
    [BUENARD]: require("../../../assets/fonts/Buenard/Buenard.ttf"),
    [PLAYWRITE]: require("../../../assets/fonts/Playwrite_DK_Loopet/PlaywriteDKLoopet.ttf"),
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const signupMutation = useMutation({
    mutationFn: cadastrarUsuario,
    onSuccess: () => {
      Alert.alert("Conta criada!", "Agora é só entrar com seu e-mail e senha.")
      router.replace("/login")
    },
    onError: () => {
      Alert.alert("Conta não criada", "Algum erro no servidor ocorreu ao criar a conta. Tente novamente mais tarde.")
    }
  });

  const loading = signupMutation.isPending;

  const mensagemErro =
    error ||
    (signupMutation.error instanceof TypeError
      ? "Não foi possível conectar ao servidor."
      : signupMutation.error?.message
    );

  if (!fontsLoaded) return null;

  function handleSignup() {
    if (loading) return;

    const nameTrim = name.trim();
    const emailTrim = email.trim();
    signupMutation.reset(); // limpa o erro da tentativa anterior

    if (!nameTrim || !emailTrim || !password || !confirmPassword) {
      setError("Preencha todos os campos.");
      return;
    }

    if (!isValidEmail(emailTrim)) {
      setError("Digite um e-mail válido.");
      return;
    }

    if (password.length < MIN_PASSWORD) {
      setError(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`);
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não são iguais.");
      return;
    }

    setError("");
    signupMutation.mutate({ nome: nameTrim, email: emailTrim, senha: password });
  }

  // moldura ondulada do topo
  const scallopR = width / 14;
  const scallopCount = 7;
  const scallopCy = scallopR * 3.4;

  // flor do topo
  const topSize = width * 1.3;

  // flores da base
  const bottomSize = width * 1.4;

  const inputWidth = width * 0.85;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* faixa verde com a borda ondulada */}
      <Svg
        width={width}
        height={scallopCy}
        style={styles.topBand}
        pointerEvents="none"
      >
        <Rect
          x={0}
          y={0}
          width={width}
          height={scallopCy}
          fill={COLORS.darkgreen}
        />
        {Array.from({ length: scallopCount }).map((_, i) => (
          <Circle
            key={i}
            cx={scallopR + i * scallopR * 2}
            cy={scallopCy}
            r={scallopR}
            fill={COLORS.beige}
          />
        ))}
      </Svg>

      {/* flor do topo, girado */}
      <Image
        source={flor}
        resizeMode="contain"
        pointerEvents="none"
        style={{
          position: "absolute",
          width: topSize,
          height: topSize,
          top: -topSize * 0.2,
          right: -topSize * 0.5,
          transform: [{ rotate: `${TOP_ROTATION}deg` }],
        }}
      />

      {/* flores da base */}
      <Image
        source={flores}
        resizeMode="contain"
        pointerEvents="none"
        style={{
          position: "absolute",
          width: bottomSize,
          height: bottomSize,
          left: (width - bottomSize) / 2,
          bottom: -bottomSize * 0.7,
        }}
      />

      {/* conteúdo */}
      <KeyboardAvoidingView
        style={StyleSheet.absoluteFill}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingTop: height * 0.15 },
          ]}
        >
          <Image
            source={logo}
            resizeMode="contain"
            style={{ width: width * 0.92, height: width * 0.3 }}
          />

          <Text style={styles.title}>create your account</Text>

          {/* nome de usuário */}
          <View style={[styles.inputBox, { width: inputWidth }]}>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="name"
              placeholderTextColor={DARKGREEN_35}
              style={styles.input}
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              accessibilityLabel="Nome de usuário"
            />
          </View>

          {/* email */}
          <View style={[styles.inputBox, { width: inputWidth, marginTop: 20 }]}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="email"
              placeholderTextColor={DARKGREEN_35}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              accessibilityLabel="Email"
            />
          </View>

          {/* senha */}
          <View style={[styles.inputBox, { width: inputWidth, marginTop: 20 }]}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="password"
              placeholderTextColor={DARKGREEN_35}
              style={[styles.input, { paddingRight: 8 }]}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="next"
              accessibilityLabel="Senha"
            />
            <Pressable
              onPress={() => setShowPassword((v) => !v)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              <Text style={styles.toggleText}>
                {showPassword ? "ocultar" : "mostrar"}
              </Text>
            </Pressable>
          </View>

          {/* confirmar senha */}
          <View style={[styles.inputBox, { width: inputWidth, marginTop: 20 }]}>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="confirm password"
              placeholderTextColor={DARKGREEN_35}
              style={[styles.input, { paddingRight: 8 }]}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="done"
              onSubmitEditing={handleSignup}
              accessibilityLabel="Confirmar senha"
            />
            <Pressable
              onPress={() => setShowConfirmPassword((v) => !v)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                showConfirmPassword
                  ? "Ocultar confirmação de senha"
                  : "Mostrar confirmação de senha"
              }
            >
              <Text style={styles.toggleText}>
                {showConfirmPassword ? "ocultar" : "mostrar"}
              </Text>
            </Pressable>
          </View>

          {mensagemErro ? <Text style={styles.error}>{mensagemErro}</Text> : null}

          {/* sign up */}
          <Pressable
            onPress={handleSignup}
            disabled={loading}
            style={({ pressed }) => [
              styles.button,
              { marginTop: mensagemErro ? 16 : 28 },
              pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Criar conta"
          >
            {loading ? (
              <ActivityIndicator color={COLORS.darkgreen} />
            ) : (
              <Text style={styles.buttonText}>sign up</Text>
            )}
          </Pressable>

          {/* link login */}
          <Text style={styles.loginText}>
            already have an account?{" "}
            <Link href="/login" replace style={styles.loginLink}>
              login
            </Link>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.beige,
    overflow: "hidden",
  },
  topBand: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  content: {
    alignItems: "center",
    paddingBottom: 40,
  },
  title: {
    marginTop: 6,
    marginBottom: 36,
    fontFamily: PLAYWRITE,
    fontSize: 24,
    textAlign: "center",
    color: COLORS.darkgreen,
  },
  inputBox: {
    height: 66,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    borderRadius: 24,
    backgroundColor: COLORS.beige,
    shadowColor: COLORS.darkgreen,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 10,
  },
  input: {
    flex: 1,
    height: "100%",
    fontFamily: BUENARD,
    fontSize: 18,
    color: COLORS.darkgreen,
  },
  toggleText: {
    fontFamily: BUENARD,
    fontSize: 16,
    color: DARKGREEN_35,
  },
  error: {
    marginTop: 14,
    paddingHorizontal: 24,
    fontFamily: BUENARD,
    fontSize: 16,
    textAlign: "center",
    color: COLORS.darkgreen,
  },
  button: {
    width: 150,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: BUENARD,
    fontSize: 18,
    letterSpacing: 0.8,
    color: DARKGREEN_60,
  },
  loginText: {
    marginTop: 10,
    fontFamily: PLAYWRITE,
    fontSize: 18,
    textAlign: "center",
    color: COLORS.darkgreen,
  },
  loginLink: {
    textDecorationLine: "underline",
  },
});
