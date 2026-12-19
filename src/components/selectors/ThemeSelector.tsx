// Components
import SegmentedButton from '@/components/buttons/SegmentedButton'

// Types
import type { Locale } from '@/types/locales'
import { Theme } from '@/types/themes'

// Utils
import { isValidTheme } from '@/utils/themes'

// React
import { useEffect, useState } from 'react'

// i18n
import { useTranslations } from '@/i18n/utils'

interface Props {
  currentLocale: Locale
}

export default function ThemeSelector({ currentLocale }: Props) {
  const [theme, setTheme] = useState<Theme>(Theme.system)
  const t = useTranslations(currentLocale)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')

    if (isValidTheme(savedTheme)) setTheme(savedTheme)
  }, [])

  function handleThemeChange(theme: Theme) {
    setTheme(theme)
    localStorage.setItem('theme', theme)

    const isDark =
      theme === Theme.dark ||
      (theme === Theme.system &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)

    document.documentElement.classList.toggle('dark', isDark)
  }

  return (
    <SegmentedButton
      segmentedOptions={[
        {
          label: t('theme.light'),
          onClick: () => handleThemeChange(Theme.light),
          isSelected: theme === Theme.light
        },
        {
          label: t('theme.dark'),
          onClick: () => handleThemeChange(Theme.dark),
          isSelected: theme === Theme.dark
        },
        {
          label: t('theme.system'),
          onClick: () => handleThemeChange(Theme.system),
          isSelected: theme === Theme.system
        }
      ]}
    />
  )
}
