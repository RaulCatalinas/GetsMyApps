import type { SegmentedOption } from '@/types/segmented-button'

interface Props {
  segmentedOptions: SegmentedOption[]
}

export default function SegmentedButton({ segmentedOptions }: Props) {
  return (
    <div
      role="group"
      className="inline-flex w-fit rounded-xl bg-[#f0f1f8] p-1 dark:bg-[#222438]"
    >
      {segmentedOptions.map(({ label, onClick, isSelected }, index) => (
        <button
          key={index}
          type="button"
          onClick={onClick}
          aria-pressed={isSelected}
          className={`
            w-auto rounded-[10px] border px-4 py-2 text-sm font-medium
            transition-colors duration-150 border-transparent
            ${
              isSelected
                ? 'bg-white text-gray-900 shadow-sm dark:bg-[#191b29] dark:text-white'
                : 'bg-transparent text-gray-600 hover:bg-white/60 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700/60 dark:hover:text-white'
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
