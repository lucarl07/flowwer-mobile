import type { Href } from 'expo-router'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'

import { useRouter } from 'expo-router'
import { Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useMemo } from 'react'

import { COLORS } from '@/utils/ui'
import createStyles from './FlowwerTabBar.styles'
import ScallopEdge from './ScallopEdge'

const hrefFor = (name: string): Href =>
  (name === 'index' ? '/(domain)' : `/${name}`) as Href

export default function FlowwerTabBar({ state, descriptors }: BottomTabBarProps) {
  const router = useRouter()
  const { bottom } = useSafeAreaInsets()

  const styles = useMemo(() => createStyles(bottom), [bottom])

  return (
    <View style={{ backgroundColor: COLORS.beige }}>
      <ScallopEdge color={COLORS.lightgreen} />

      <View style={styles.pages}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key]
          const focused = state.index === index

          return (
            <Pressable
              key={route.key}
              onPress={() => router.navigate(hrefFor(route.name))}
              accessibilityLabel={options.title ?? route.name}
              accessibilityState={{ selected: focused }}
              style={styles.pagePressable}
            >
              <View style={[
                styles.pageView,
                focused && styles.pageViewFocused,
              ]}>
                {options.tabBarIcon?.({ focused, color: '', size: 32 })}
              </View>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

