import type { Color } from '@/types/color'

export const BACKGROUND_COLORS: Record<string, Color> = {
  purple: '#302b4d',
  green: '#18392e',
  warning: '#40331c'
} as const

export const FOREGROUND_COLORS: Record<string, Color> = {
  purple: '#',
  green: '#',
  warning: '#'
} as const
