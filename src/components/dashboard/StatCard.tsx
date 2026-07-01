'use client'

import * as React from 'react'

import type { ReactNode } from 'react'

import { Card } from '../../components/ui/Card'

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
    <Card className="flex items-start justify-between gap-4 bg-white">
      <div>
        <div className="text-sm font-medium text-gray-600">{title}</div>
        <div className="mt-1 text-2xl font-bold text-gray-900">{value}</div>
        {subtitle ? <div className="mt-1 text-xs text-gray-600">{subtitle}</div> : null}
      </div>
      {icon ? <div className="text-blue-600">{icon}</div> : null}
    </Card>
  )
}

