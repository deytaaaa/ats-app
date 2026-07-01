import * as React from 'react'

import { cn } from '@/lib/utils'

export type EmptyStateProps = {
  title: string
  description?: string
  className?: string
  action?: React.ReactNode
}

export function EmptyState({
  title,
  description,
  className,
  action,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-center',
        className
      )}
    >
      <div className="text-lg font-semibold text-gray-900">{title}</div>
      {description && (
        <div className="mt-2 text-sm text-gray-600">{description}</div>
      )}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  )
}

