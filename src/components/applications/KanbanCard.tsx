'use client'

import * as React from 'react'

import type { Application } from '../../types/application'
import type { ApplicationStatus } from '../../types/application'

import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

export type DndKitDataShape = {
  application: Application & { status: ApplicationStatus }
}

export default function KanbanCard({
  application,
  onClick,
}: {
  application: DndKitDataShape['application']
  onClick?: (id: string) => void
}) {
  return (
    <Card
      className="bg-white border border-gray-200 rounded-xl shadow-sm p-3 cursor-pointer hover:border-blue-200"
      onClick={() => onClick?.(application.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.(application.id)
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-gray-900 truncate">{application.company_name}</div>
          <div className="text-xs text-gray-600 truncate">{application.job_title}</div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <Badge variant="primary">{application.priority ?? 'Medium'}</Badge>
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-600">{application.date_applied ?? application.created_at}</div>
    </Card>
  )
}


