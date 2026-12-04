import { useFonts } from "expo-font";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, useWindowDimensions, View, } from "react-native";
import Svg, { Circle, Rect } from "react-native-svg";
import { COLORS } from "../../utils/ui";
import { useMutation } from "@tanstack/react-query";
import { fazerLogin, LoginDados } from "@/api/auth.api";
import { saveToken } from "@/api/token";

const logo = require("../../../assets/images/logo.png");
const flor = require("../../../assets/images/flor.png");
const flores = require("../../../assets/images/flores.png");

const DARKGREEN_35 = `${COLORS.darkgreen}59`;
const DARKGREEN_60 = `${COLORS.darkgreen}99`;
const BUENARD = "Buenard";
const PLAYWRITE = "Playwrite";
const TOP_ROTATION = 180;

// validação de formato do email
function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default function Login() {
  const { width, height } = useWindowDimensions();

  const [fontsLoaded] = useFonts({
    [BUENARD]: require("../../../assets/fonts/Buenard/Buenard.ttf"),
    [PLAYWRITE]: require("../../../assets/fonts/Playwrite_DK_Loopet/PlaywriteDKLoopet.ttf"),
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const loginMutation = useMutation({
    mutationFn: fazerLogin,
    onSuccess: ({ token }) => saveToken(token),
  })

  const loading = loginMutation.isPending

  const mensagemErro = error || 
    (loginMutation.error instanceof TypeError
      ? "Não foi possível conectar ao servidor."
      : loginMutation.error?.message
    );

  if (!fontsLoaded) return null;

  function handleLogin() {
    if (loading) return;

    const emailTrim = email.trim();
    loginMutation.reset(); // limpa o erro da tentativa anterior

    if (!emailTrim || !password) {
      setError("Preencha email e senha.");
      return;
    }

    if (!isValidEmail(emailTrim)) {
      setError("Digite um e-mail válido.");
      return;
    }

    setError("");
    loginMutation.mutate({ email: emailTrim, senha: password });
  }

  // moldura ondulada do topo
  const scallopR = width / 14;
  const scallopCount = 7;
  const scallopCy = scallopR * 3.4;

  // flor do topo (direita)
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
        <Rect x={0} y={0} width={width} height={scallopCy} fill={COLORS.darkgreen} />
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
          bottom: -bottomSize * 0.4,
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

          <Text style={styles.title}> flow into your account</Text>

          {/* email */}
          <View style={[styles.inputBox, { width: inputWidth }]}>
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
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="done"
              onSubmitEditing={handleLogin}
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

          {mensagemErro && <Text style={styles.error}>{mensagemErro}</Text>}

          {/* botão login */}
          <Pressable
            onPress={handleLogin}
            disabled={loading}
            style={({ pressed }) => [
              styles.button,
              { marginTop: mensagemErro ? 16 : 28 },
              pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Login"
          >
            {loading ? (
              <ActivityIndicator color={COLORS.darkgreen} />
            ) : (
              <Text style={styles.buttonText}>login</Text>
            )}
          </Pressable>

          {/* link cadastro */}
          <Text style={styles.signupText}>
            don’t have an account?{" "}
            <Link href="/signup" style={styles.signupLink}>
              sign up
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
    // brilho/sombra suave em volta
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
  signupText: {
    marginTop: 10,
    fontFamily: PLAYWRITE,
    fontSize: 18,
    textAlign: "center",
    color: COLORS.darkgreen,
  },
  signupLink: {
    textDecorationLine: "underline",
  },
});
