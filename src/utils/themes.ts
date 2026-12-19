import { Theme } from '@/types/themes'

export function isValidTheme(value: string | null): value is Theme {
  return Object.values(Theme).includes(value as Theme)
}
