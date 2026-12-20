import type { MouseEventHandler } from 'react'

export interface SegmentedOption {
  label: string
  onClick: MouseEventHandler<HTMLButtonElement>
  isSelected: boolean
}
