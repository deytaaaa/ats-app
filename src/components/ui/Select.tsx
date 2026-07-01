'use client'

import * as React from 'react'

export type SelectOption = { label: string; value: string }

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: SelectOption[]
}

export function Select({ className, options, ...props }: SelectProps) {
  return (
    <select
      className={`w-full border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-white h-10 px-3 text-sm text-gray-900 outline-none ${className ?? ''}`}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="text-gray-900">
          {opt.label}
        </option>
      ))}
    </select>
  )
}

