import * as React from 'react'

import { cn } from '@/lib/utils'

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'primary'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const base =
    'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium'

  const variantClass =
    variant === 'primary'
      ? 'bg-blue-600 text-white'
      : 'bg-blue-100 text-blue-700'

  return <span className={cn(base, variantClass, className)} {...props} />
}

