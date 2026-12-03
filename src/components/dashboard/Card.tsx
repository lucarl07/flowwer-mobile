import type { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { COLORS } from "../../utils/ui";

type CardProps = {
  title?: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export default function Card({ title, style, children }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.beige,
    borderRadius: 24,
    padding: 20,
    zIndex: 1,
  },
  title: {
    color: COLORS.darkgreen,
    fontSize: 15,
    marginBottom: 8,
  },
});
