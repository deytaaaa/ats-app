'use client'

import * as React from 'react'

import type { ApplicationStatus } from '../../types/application'

import { Card } from '../ui/Card'

export default function StatusChart({
  data,
}: {
  data: Array<{ status: ApplicationStatus; count: number }>
}) {
  // Minimal placeholder without recharts to avoid runtime/chart config issues.
  // StatusCard will be rendered as list; avoids additional dependencies.
  const total = data.reduce((acc, d) => acc + d.count, 0)

  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-gray-900">Application Status</div>
      </div>

      <div className="mt-4 space-y-3">
        {data.map((d) => {
          const pct = total ? Math.round((d.count / total) * 100) : 0
          return (
            <div key={d.status} className="flex items-center justify-between gap-4">
              <div className="text-sm text-gray-700">{d.status}</div>
              <div className="text-sm font-semibold text-gray-900">{d.count}</div>
              <div className="w-24 h-2 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

