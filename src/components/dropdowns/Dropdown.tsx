// Types
import type { DropdownOption } from '@/types/dropdown-option'

// React
import type { ChangeEventHandler } from 'react'

interface Props {
  value: string
  onChange: ChangeEventHandler<HTMLSelectElement>
  dropdownOptions: DropdownOption[]
}

export default function Dropdown({ value, onChange, dropdownOptions }: Props) {
  return (
    <select
      onChange={onChange}
      value={value}
      className="bg-white text-gray-900 dark:bg-gray-800 dark:text-white px-2 py-1 rounded-lg"
    >
      {dropdownOptions.map(({ label, value }) => (
        <option
          key={value}
          value={value}
          className="bg-white text-gray-900 dark:bg-gray-800 dark:text-white"
        >
          {label}
        </option>
      ))}
    </select>
  )
}
