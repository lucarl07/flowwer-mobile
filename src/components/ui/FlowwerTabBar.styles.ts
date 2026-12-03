import { COLORS } from '@/utils/ui'
import { StyleSheet } from 'react-native'

const SIZE = 48
const SIZE_FOCUSED = 60

const createStyles = (bottom: number) =>
  StyleSheet.create({
    pages: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 8,
      paddingBottom: bottom,
      paddingInline: 30,
      minHeight: 96,
    },
    pagePressable: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pageView: {
      width: SIZE,
      height: SIZE,
      borderRadius: SIZE / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pageViewFocused: {
      width: SIZE_FOCUSED,
      height: SIZE_FOCUSED,
      borderRadius: SIZE_FOCUSED / 2,
      backgroundColor: COLORS.pink
    },
  })

export default createStyles
