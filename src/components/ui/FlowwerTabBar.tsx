import type { Href } from 'expo-router'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'

import { useRouter } from 'expo-router'
import { Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { COLORS } from '@/utils/ui'
import ScallopEdge from './ScallopEdge'

const hrefFor = (name: string): Href =>
  (name === 'index' ? '/(domain)' : `/${name}`) as Href

export default function FlowwerTabBar({ state, descriptors }: BottomTabBarProps) {
  const router = useRouter()
  const { bottom } = useSafeAreaInsets()

  return (
    <View style={{ backgroundColor: COLORS.beige }}>
      <ScallopEdge color={COLORS.lightgreen} />

      <View 
        className="flex-row items-center" 
        style={{ paddingBottom: bottom, paddingTop: 8, minHeight: 72 }}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key]
          const focused = state.index === index

          return (
            <Pressable
              key={route.key}
              onPress={() => router.navigate(hrefFor(route.name))}
              accessibilityLabel={options.title ?? route.name}
              accessibilityState={{ selected: focused }}
              className="flex-1 items-center justify-center"
            >
              <View
                className="items-center justify-center rounded-full"
                style={{
                  width: focused ? 60 : 48,
                  height: focused ? 60 : 48,
                  backgroundColor: focused ? COLORS.pink : 'transparent',
                  transform: [{ translateY: focused ? -8 : 0 }],
                  ...(focused && {
                    shadowColor: COLORS.pink,
                    shadowOpacity: 0.5,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 6 },
                    elevation: 6,
                  }),
                }}
              >
                {options.tabBarIcon?.({ focused, color: '', size: 28 })}
              </View>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}
