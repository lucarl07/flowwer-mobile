import { useState } from 'react'
import { View } from 'react-native'
import Svg, { Path } from 'react-native-svg'

export default function ScallopEdge({ color, radius = 14 }: { color: string; radius?: number }) {
  const [width, setWidth] = useState(0)
  const w = radius * 2
  const count = Math.ceil(width / w)

  const d =
    `M0 ${radius} ` +
    Array.from({ length: count }, (_, i) => `A ${radius} ${radius} 0 0 1 ${(i + 1) * w} ${radius}`).join(' ') +
    ` V ${radius * 2} H0 Z`

  return (
    <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} style={{ height: radius }}>
      <Svg width={width} height={radius}>
        <Path d={d} fill={color} />
      </Svg>
    </View>
  )
}
