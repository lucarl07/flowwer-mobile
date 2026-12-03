import { useState } from "react";
import { StyleSheet, View, type LayoutChangeEvent } from "react-native";
import Svg, { G, Path, Text as SvgText, TSpan } from "react-native-svg";

import Card from "./Card";
import { COLORS } from "../../utils/ui";
import { formatPercent } from "../../utils/format";

export type CategoryDatum = {
  nome: string;
  valor: number;
  cor: string;
};

type Props = { data: CategoryDatum[] };

const polar = (cx: number, cy: number, r: number, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.sin(rad), y: cy - r * Math.cos(rad) };
};

function slicePath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  a0: number,
  a1: number,
) {
  const large = a1 - a0 > 180 ? 1 : 0;
  const o0 = polar(cx, cy, rOut, a0);
  const o1 = polar(cx, cy, rOut, a1);
  const i1 = polar(cx, cy, rIn, a1);
  const i0 = polar(cx, cy, rIn, a0);
  return [
    `M ${o0.x} ${o0.y}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${o1.x} ${o1.y}`,
    `L ${i1.x} ${i1.y}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${i0.x} ${i0.y}`,
    "Z",
  ].join(" ");
}

export default function CategoryPieChart({ data }: Props) {
  const [size, setSize] = useState({ w: 0, h: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ w: width, h: height });
  };

  const total = data.reduce((s, d) => s + d.valor, 0);
  const cx = size.w / 2;
  const cy = size.h / 2;
  const half = Math.min(size.w, size.h) / 2;
  const rOut = half * 0.72;
  const rIn = half * 0.42;

  let acc = 0;

  return (
    <Card title="Gastos por categoria" style={styles.card}>
      <View style={styles.wrapper} onLayout={onLayout}>
        {size.w > 0 && (
          <Svg width={size.w} height={size.h}>
            {data.map((d) => {
              const a0 = (acc / total) * 360;
              acc += d.valor;
              const a1 = (acc / total) * 360;
              const mid = polar(cx, cy, rOut + 18, (a0 + a1) / 2);
              return (
                <G key={d.nome}>
                  <Path d={slicePath(cx, cy, rIn, rOut, a0, a1)} fill={d.cor} />
                  <SvgText
                    x={mid.x}
                    y={mid.y}
                    fontSize={10}
                    fill={COLORS.darkgreen}
                    textAnchor="middle"
                  >
                    <TSpan x={mid.x} dy="-0.2em">
                      {d.nome}
                    </TSpan>
                    <TSpan x={mid.x} dy="1.1em">
                      {formatPercent(d.valor)}
                    </TSpan>
                  </SvgText>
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
  wrapper: { flex: 1, minHeight: 0 },
});
