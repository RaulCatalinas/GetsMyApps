import Dropdown from '@/components/dropdowns/Dropdown'
import { Locale } from '@/types/locales'
import type { ChangeEvent } from 'react'

interface Props {
  currentLocale: Locale
  currentPath: string
}

export default function LanguageSelector({
  currentLocale,
  currentPath
}: Props) {
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const locale = event.target.value as Locale
    const path = currentPath.replace(/^\/|\/$/g, '')

    const localePath = locale === Locale.EN ? `/${path}` : `/es/${path}`

    window.location.href = localePath
  }

  return (
    <Dropdown
      value={currentLocale}
      onChange={handleChange}
      dropdownOptions={[
        { label: 'English', value: Locale.EN },
        { label: 'Español', value: Locale.ES }
      ]}
    />
  )
}
