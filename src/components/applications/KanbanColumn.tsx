'use client'

import * as React from 'react'

import type { ApplicationStatus } from '../../types/application'

import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import type { DndKitDataShape } from './KanbanCard'
import KanbanCard from './KanbanCard'


export default function KanbanColumn({
  status,
  items,
  onRowClick,
}: {
  status: ApplicationStatus
  items: DndKitDataShape['application'][]
  onRowClick?: (id: string) => void
}) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-3">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-medium text-gray-900">{status}</div>
        <Badge variant="primary">{items.length}</Badge>
      </div>

      <div className="space-y-3">
        {items.map((a) => (
          <KanbanCard key={a.id} application={a} onClick={onRowClick} />
        ))}
      </div>
    </Card>
  )
}


