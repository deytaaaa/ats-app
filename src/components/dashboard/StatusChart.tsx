'use client'

import * as React from 'react'
import type { ApplicationStatus } from '../../types/application'

export default function StatusChart({
  data,
  className,
}: {
  data: Array<{ status: ApplicationStatus; count: number }>
  className?: string
}) {
  const total = data.reduce((acc, d) => acc + d.count, 0)

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 h-full ${className ?? ''}`}>
      <div className="text-base font-semibold text-gray-900 mb-4">Application Status</div>

      {data.length === 0 ? (
        <div className="flex items-center justify-center h-32 text-sm text-gray-500">
          No application data yet.
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((d) => {
            const pct = total ? Math.round((d.count / total) * 100) : 0
            return (
              <div key={d.status}>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm text-gray-700">{d.status}</div>
                  <div className="text-sm font-semibold text-gray-900">{d.count}</div>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}