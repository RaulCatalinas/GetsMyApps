// Constants
import { OS_KEYS } from '@/constants/os'

// Types
import type { Os } from '@/types/projects'

export function isOsKey(value: string): value is Os {
  return (OS_KEYS as readonly string[]).includes(value)
}
