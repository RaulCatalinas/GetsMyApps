import type { BadgeVariant } from '@/types/badges'
import type { Color } from '@/types/color'

export const BACKGROUND_COLORS: Record<BadgeVariant, Color> = {
  purple: {
    light: '#eeebff',
    dark: '#302b4d'
  },
  green: {
    light: '#e5f6ee',
    dark: '#18392e'
  },
  warning: {
    light: '#fff2d6',
    dark: '#40331c'
  }
} as const

export const FOREGROUND_COLORS: Record<BadgeVariant, Color> = {
  purple: {
    light: '#6657d9',
    dark: '#a99cff'
  },
  green: {
    light: '#16845b',
    dark: '#75ddb0'
  },
  warning: {
    light: '#9a6500',
    dark: '#ffd27a'
  }
} as const
