import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import {
  Image, Pressable, StyleSheet, Text, useWindowDimensions, View,
} from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { COLORS } from "../utils/ui";

const logo = require("../../assets/images/logo.png");
const flores = require("../../assets/images/flores.png");
const flor = require("../../assets/images/flor.png");

const Buenard = "Buenard";
const TOP_ROTATION = 180;
const TOP_FLIP = false;

export default function Index() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const [fontsLoaded] = useFonts({
    [Buenard]: require("../../assets/fonts/Buenard/Buenard.ttf"),
  });

  if (!fontsLoaded) return null;

  const waveHeight = height * 0.42;
  const scallopR = width / 14;
  const scallopCount = 7;

  // tamanho da flor do topo e da bola verde 
  const topSize = width * 1;
  const circleR = width * 0.3;

  return (
    <View style={styles.container}>
      {/* bola verde atrás da flor do topo */}
      <Svg
        width={width}
        height={circleR * 2}
        style={styles.topCircle}
        pointerEvents="none"
      >
        <Circle
          cx={width * 0.9}
          cy={circleR * 0.55}
          r={circleR}
          fill={COLORS.darkgreen}
        />
      </Svg>

      {/* flor do topo */}
      <Image
        source={flores}
        resizeMode="contain"
        pointerEvents="none"
        style={[
          styles.lilyTop,
          {
            width: topSize,
            height: topSize,
            top: -topSize * 0.2,
            right: -topSize * 0.3,
            transform: [
              { rotate: `${TOP_ROTATION}deg` },
              { scaleX: TOP_FLIP ? -1 : 1 },
            ],
          },
        ]}
      />

      {/* onda verde escura */}
      <View
        style={[styles.waveWrapper, { height: waveHeight }]}
        pointerEvents="none"
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 414 380"
          preserveAspectRatio="none"
        >
          <Path
            d="M0 70 C 60 10, 150 0, 230 40 C 300 75, 340 110, 414 120 L 414 380 L 0 380 Z"
            fill={COLORS.darkgreen}
          />
        </Svg>

        {/* borda "ondulada" na base */}
        <Svg
          width={width}
          height={scallopR * 1.4}
          style={styles.scallops}
          pointerEvents="none"
        >
          {Array.from({ length: scallopCount }).map((_, i) => (
            <Circle
              key={i}
              cx={scallopR + i * scallopR * 2}
              cy={scallopR * 1.4}
              r={scallopR}
              fill={COLORS.beige}
            />
          ))}
        </Svg>
      </View>

      {/* flores inferior esquerdo */}
      <Image
        source={flor}
        resizeMode="contain"
        pointerEvents="none"
        style={[
          styles.lilyBottom,
          { width: width * 1.5, height: width * 1.8 },
        ]}
      />

      {/* texto verde à direita */}
      <Text
        pointerEvents="none"
        style={[
          styles.bottomText,
          { width: width * 0.38, top: height * 0.85 },
        ]}
      >
        Controle seus gastos, acompanhe seu saldo e alcance seus objetivos com
        facilidade e clareza
      </Text>

      {/* logo + tagline + botão*/}
      <View style={[styles.hero, { top: height * 0.3 }]}>
        <Image
          source={logo}
          resizeMode="contain"
          pointerEvents="none"
          style={{
            width: width * 1,
            height: width * 0.38,
            transform: [{ translateY: 48 }, { translateX: 0 }],
          }}
        />
        <Text style={styles.tagline}>
          Organize suas finanças,{"\n"}realize seus desejos
        </Text>

        <Pressable
          onPress={() => {
            router.push("/login");
          }}
          style={({ pressed }) => [
            styles.button,
            pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Login"
        >
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.beige,
    overflow: "hidden",
  },
  topCircle: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  lilyTop: {
    position: "absolute",
  },
  hero: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 10,
    elevation: 10,
  },
  tagline: {
    marginTop: 4,
    fontFamily: Buenard,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: 0.8,
    textAlign: "center",
    color: COLORS.darkgreen,
  },
  button: {
    marginTop: 30,
    backgroundColor: COLORS.lightgreen,
    paddingVertical: 14,
    paddingHorizontal: 64,
    borderRadius: 999,
    minWidth: 196,
    alignItems: "center",
  },
  buttonText: {
    fontFamily: Buenard,
    fontSize: 20,
    color: COLORS.blue,
  },
  waveWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  scallops: {
    position: "absolute",
    left: 0,
    bottom: 0,
  },
  lilyBottom: {
    position: "absolute",
    right: 120,
    bottom: -90,
  },
  bottomText: {
    position: "absolute",
    right: 18,
    fontFamily: Buenard,
    fontSize: 20,
    lineHeight: 21,
    textAlign: "center",
    color: COLORS.lightgreen,
  },
});