import { ReactNode } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { useFonts } from "expo-font";
import { SafeAreaView } from "react-native-safe-area-context";

export const colors = {
  green: "#082f20",
  cream: "#f5f1d5",
  pink: "#ffaab1",
  lime: "#bfdb81",
  input: "#e1e0c5",
  blue: "#0b6470",
};
export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.green },
  content: { paddingBottom: 30 },
  creamPanel: { backgroundColor: colors.cream, padding: 20 },
  title: {
    color: colors.cream,
    fontFamily: "Playwrite",
    fontSize: 22,
    textAlign: "center",
    marginVertical: 16,
  },
  text: { color: colors.green, fontFamily: "Cantarell", fontSize: 15 },
  label: {
    color: colors.green,
    fontFamily: "Cantarell",
    fontSize: 15,
    marginTop: 14,
    marginBottom: 5,
  },
  input: {
    backgroundColor: colors.input,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    color: colors.green,
    fontFamily: "Buenard",
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.green,
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: colors.lime,
    fontFamily: "Cantarell",
    fontWeight: "700",
  },
  card: { backgroundColor: colors.cream, borderRadius: 18, padding: 16 },
  row: { flexDirection: "row", alignItems: "center" },
  error: { color: "#9d303b", fontFamily: "Cantarell", marginVertical: 10 },
});
export function Shell({
  children,
  scroll = true,
}: {
  children: ReactNode;
  scroll?: boolean;
}) {
  const [loaded, error] = useFonts({
    Buenard: require("../../assets/fonts/Buenard/Buenard.ttf"),
    Cantarell: require("../../assets/fonts/Cantarell/Cantarell-Regular.ttf"),
    Playwrite: require("../../assets/fonts/Playwrite_DK_Loopet/PlaywriteDKLoopet.ttf"),
  });
  if (!loaded && !error)
    return (
      <View style={styles.screen}>
        <ActivityIndicator />
      </View>
    );
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <Header />
      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          {children}
        </ScrollView>
      ) : (
        children
      )}
    </SafeAreaView>
  );
}
export function Header() {
  return (
    <View style={{ backgroundColor: colors.cream, height: 88 }}>
      <Image
        source={require("../../assets/images/logo.png")}
        resizeMode="contain"
        style={{ width: 155, height: 68, marginLeft: 12 }}
      />
      <Wave color={colors.cream} />
    </View>
  );
}
export function Wave({ color = colors.lime }: { color?: string }) {
  return (
    <Svg
      height={19}
      width="100%"
      viewBox="0 0 320 18"
      preserveAspectRatio="none"
      style={{ position: "absolute", bottom: -18, zIndex: 1 }}
    >
      <Path
        d="M0 0 H320 V2 Q296 34 272 2 Q248 34 224 2 Q200 34 176 2 Q152 34 128 2 Q104 34 80 2 Q56 34 32 2 Q16 27 0 2 Z"
        fill={color}
      />
    </Svg>
  );
}
export function Action({
  title,
  onPress,
  pink,
  disabled,
}: {
  title: string;
  onPress: () => void;
  pink?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        pink && { backgroundColor: colors.pink },
        disabled && { opacity: 0.5 },
      ]}
    >
      <Text style={[styles.buttonText, pink && { color: colors.green }]}>
        {title}
      </Text>
    </Pressable>
  );
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#888875"
        {...props}
        style={[styles.input, props.style]}
      />
    </View>
  );
}
export function Message({
  message,
  retry,
}: {
  message: string;
  retry?: () => void;
}) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={[styles.text, { color: colors.pink, textAlign: "center" }]}>
        {message}
      </Text>
      {retry && <Action title="Tentar novamente" onPress={retry} pink />}
    </View>
  );
}
export function IconButton({
  source,
  onPress,
  label,
}: {
  source: number;
  onPress: () => void;
  label: string;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      onPress={onPress}
      hitSlop={10}
    >
      <Image
        source={source}
        resizeMode="contain"
        style={{ width: 28, height: 28 }}
      />
    </Pressable>
  );
}
