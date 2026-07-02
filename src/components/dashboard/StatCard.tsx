'use client'

import * as React from 'react'
import type { ReactNode } from 'react'

export default function StatCard({
  title,
  value,
  icon,
  subtitle,
}: {
  title: string
  value: number
  icon?: ReactNode
  subtitle?: string
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-gray-500">{title}</div>
          <div className="mt-2 text-3xl font-bold text-gray-900">{value}</div>
          {subtitle ? <div className="mt-1 text-xs text-gray-500">{subtitle}</div> : null}
        </div>
        {icon ? <div className="text-blue-600">{icon}</div> : null}
      </div>
    </div>
  )
}