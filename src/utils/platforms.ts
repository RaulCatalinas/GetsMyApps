import type { Platform } from '@/types/projects'

export const hasOsAndIcon = ({ os, icon }: Platform) => os !== '' && icon !== ''

export const hasDownloadUrl = ({ downloadURL }: Platform) =>
  downloadURL !== null
