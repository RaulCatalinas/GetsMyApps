//Components
import SegmentedButton from '@/components/buttons/SegmentedButton'

// Types
import { Theme } from '@/types/themes'

// Utils
import { isValidTheme } from '@/utils/themes'

// React
import { useEffect, useState } from 'react'

export default function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>(Theme.system)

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
          label: 'Light',
          onClick: () => handleThemeChange(Theme.light),
          isSelected: theme === Theme.light
        },
        {
          label: 'Dark',
          onClick: () => handleThemeChange(Theme.dark),
          isSelected: theme === Theme.dark
        },
        {
          label: 'System',
          onClick: () => handleThemeChange(Theme.system),
          isSelected: theme === Theme.system
        }
      ]}
    />
  )
}
