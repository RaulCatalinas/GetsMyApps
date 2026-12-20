// Components
import SelectOsDropdown from '@/components/dropdowns/SelectOsDropdown'

// React
import { useState } from 'react'

// Types
import type { Locale } from '@/types/locales'
import type { Platform } from '@/types/projects'

// Utils
import { isOsKey } from '@/utils/os'
import { hasDownloadUrl } from '@/utils/platforms'

// i18n
import { useTranslations } from '@/i18n/utils'

interface Props {
  currentLocale: Locale
  inDevelopment: boolean
  platforms: Platform[]
  loadingImageStrategy: 'lazy' | 'eager'
}

export default function DownloadButton({
  currentLocale,
  inDevelopment,
  platforms,
  loadingImageStrategy
}: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const t = useTranslations(currentLocale)

  const handleDownload = (selectedOs: string) => {
    setIsOpen(false)

    if (!isOsKey(selectedOs)) return

    const platform = platforms.find(({ os }) => os === selectedOs)

    if (platform === undefined || platform.downloadURL === null) return

    const $a = document.createElement('a')

    $a.setAttribute('href', platform.downloadURL)
    $a.click()
    $a.remove()
  }

  const availableOs = platforms
    .filter(hasDownloadUrl)
    .map(({ os }) => os)
    .filter(isOsKey)

  return (
    <div className="relative inline-block">
      <button
        disabled={inDevelopment}
        onClick={() => {
          setIsOpen(!isOpen)
        }}
        className={`
    w-full px-6 py-2.5 rounded-xl border font-semibold transition-colors
    cursor-pointer bg-[#6657d9] border-[#6657d9] text-white
    enabled:hover:bg-[#5648c4] enabled:hover:border-[#5648c4]
    dark:bg-[#a99cff] dark:border-[#a99cff] dark:text-[#10111a]
    dark:enabled:hover:bg-[#bdb3ff] dark:enabled:hover:border-[#bdb3ff]
    disabled:cursor-not-allowed disabled:bg-neutral-200
    disabled:border-neutral-300 disabled:text-neutral-500
    dark:disabled:bg-[#232536] dark:disabled:border-[#303248]
    dark:disabled:text-neutral-500
  `}
      >
        <div className="flex flex-row items-center justify-center gap-2">
          <span className="text-base">{t('projects.downloadText')}</span>
          <img
            src="/icons/download-arrow.svg"
            alt={t('projects.downloadIconAtlText')}
            width={26}
            height={25}
            loading={loadingImageStrategy}
            decoding="async"
            fetchPriority="auto"
            className={
              inDevelopment
                ? 'invert-0 dark:invert opacity-50'
                : 'invert dark:invert-0'
            }
          />
        </div>
      </button>

      <SelectOsDropdown
        currentLocale={currentLocale}
        availableOs={availableOs}
        isOpen={isOpen}
        onSelect={handleDownload}
        onClose={() => {
          setIsOpen(false)
        }}
      />
    </div>
  )
}
