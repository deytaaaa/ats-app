'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400',
        className
      )}
      {...props}
    />
  )
}

