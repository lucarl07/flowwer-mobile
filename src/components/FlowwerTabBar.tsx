import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors } from "./FlowwerUI";

export function FlowwerTabIcon({
  source,
  focused,
}: {
  source: ImageSourcePropType;
  focused: boolean;
}) {
  return (
    <View style={[styles.icon, focused && styles.selected]}>
      <Image source={source} resizeMode="contain" style={styles.image} />
    </View>
  );
}

export function FlowwerTabBackground() {
  return (
    <View pointerEvents="none" style={styles.background}>
      <Svg
        width="100%"
        height={17}
        viewBox="0 0 320 17"
        preserveAspectRatio="none"
      >
        <Path
          d="M0 16 Q16 -10 32 16 Q48 -10 64 16 Q80 -10 96 16 Q112 -10 128 16 Q144 -10 160 16 Q176 -10 192 16 Q208 -10 224 16 Q240 -10 256 16 Q272 -10 288 16 Q304 -10 320 16 L320 17 L0 17 Z"
          fill={colors.cream}
          stroke={colors.lime}
          strokeWidth={4}
        />
      </Svg>
      <View style={styles.fill} />
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: { backgroundColor: colors.pink },
  image: { width: 30, height: 30 },
  background: { position: "absolute", top: -16, left: 0, right: 0, bottom: 0 },
  fill: { flex: 1, backgroundColor: colors.cream },
});
