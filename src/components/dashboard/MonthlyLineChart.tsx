import { useState } from "react";
import { StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, G, Line, Path, Text as SvgText } from "react-native-svg";

import Card from "./Card";
import { COLORS } from "../../utils/ui";

export type MonthlyDatum = {
  mes: string;
  saldo: number;
  despesa: number;
  receita: number;
};

type Props = { data: MonthlyDatum[] };

const SERIES = [
  { key: "saldo", name: "Saldo", color: "#4f7cff" },
  { key: "despesa", name: "Despesa", color: "#b58cf5" },
  { key: "receita", name: "Receita", color: "#f9b45c" },
] as const;

const M = { top: 8, right: 16, bottom: 22, left: 28 };

function niceStep(raw: number) {
  const mag = Math.pow(10, Math.floor(Math.log10(raw || 1)));
  return ([1, 2, 2.5, 5, 10].find((n) => n * mag >= raw) ?? 10) * mag;
}

// curva suave passando pelos pontos
function smoothPath(pts: { x: number; y: number }[]) {
  return pts.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = pts[i - 1];
    const mx = (prev.x + p.x) / 2;
    return `${d} C ${mx} ${prev.y} ${mx} ${p.y} ${p.x} ${p.y}`;
  }, "");
}

export default function MonthlyLineChart({ data }: Props) {
  const [size, setSize] = useState({ w: 0, h: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ w: width, h: height });
  };

  const maxVal = Math.max(
    ...data.flatMap((d) => SERIES.map((s) => d[s.key])),
    1,
  );
  const step = niceStep(maxVal / 4);
  const yMax = Math.ceil(maxVal / step) * step;
  const ticks = Array.from({ length: yMax / step + 1 }, (_, i) => i * step);

  const innerW = size.w - M.left - M.right;
  const innerH = size.h - M.top - M.bottom;
  const x = (i: number) =>
    M.left +
    (data.length === 1 ? innerW / 2 : (i / (data.length - 1)) * innerW);
  const y = (v: number) => M.top + innerH - (v / yMax) * innerH;

  return (
    <Card style={styles.card}>
      <View style={styles.legend}>
        {SERIES.map((s) => (
          <View key={s.key} style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: s.color }]} />
            <Text style={styles.legendText}>{s.name}</Text>
          </View>
        ))}
      </View>

      <View style={styles.wrapper} onLayout={onLayout}>
        {size.w > 0 && (
          <Svg width={size.w} height={size.h}>
            {ticks.map((t) => (
              <Line
                key={t}
                x1={M.left}
                x2={M.left + innerW}
                y1={y(t)}
                y2={y(t)}
                stroke={COLORS.grid}
                strokeWidth={1}
              />
            ))}
            {ticks.map((t) => (
              <SvgText
                key={`y${t}`}
                x={M.left - 6}
                y={y(t) + 4}
                fontSize={11}
                fill="#666"
                textAnchor="end"
              >
                {t}
              </SvgText>
            ))}
            {data.map((d, i) => (
              <SvgText
                key={d.mes}
                x={x(i)}
                y={size.h - 4}
                fontSize={11}
                fill="#666"
                textAnchor="middle"
              >
                {d.mes}
              </SvgText>
            ))}

            {SERIES.map((s) => {
              const pts = data.map((d, i) => ({ x: x(i), y: y(d[s.key]) }));
              return (
                <G key={s.key}>
                  <Path
                    d={smoothPath(pts)}
                    stroke={s.color}
                    strokeWidth={2}
                    fill="none"
                  />
                  {pts.map((p, i) => (
                    <Circle key={i} cx={p.x} cy={p.y} r={3} fill={s.color} />
                  ))}
                </G>
              );
            })}
          </Svg>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { height: 288 },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
    marginBottom: 4,
  },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, color: COLORS.darkgreen },
  wrapper: { flex: 1, minHeight: 0 },
});
