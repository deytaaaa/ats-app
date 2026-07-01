'use client'

import * as React from 'react'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, type, ...props }: InputProps) {
  return (
    <input
      type={type}
      className={`w-full border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-white h-10 px-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none ${className ?? ''}`}
      {...props}
    />
  )
}