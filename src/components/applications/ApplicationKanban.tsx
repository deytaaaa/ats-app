'use client'

import * as React from 'react'

import type { Application, ApplicationStatus } from '../../types/application'

import KanbanColumn from './KanbanColumn'
import type { DndKitDataShape } from './KanbanCard'

const COLUMN_ORDER: ApplicationStatus[] = [
  'Saved',
  'Applied',
  'Phone Screen',
  'Interview',
  'Offer',
  'Rejected',
]

export default function ApplicationKanban({
  items,
  loading,
  onRowClick,
}: {
  items: Application[]
  loading?: boolean
  onRowClick?: (id: string) => void
}) {
  const grouped = React.useMemo(() => {
    const map = new Map<ApplicationStatus, Application[]>()
    COLUMN_ORDER.forEach((s) => map.set(s, []))
    items.forEach((a) => {
      const arr = map.get(a.status as ApplicationStatus)
      if (arr) arr.push(a)
    })
    return map
  }, [items])

  if (loading) {
    return <div className="text-sm text-gray-600">Loading...</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {COLUMN_ORDER.map((status) => {
        const columnItems: DndKitDataShape['application'][] = (
          grouped.get(status) ?? []
        ).map((a) => ({
          ...a,
          status,
        }))

        return (
          <KanbanColumn
            key={status}
            status={status}
            items={columnItems}
            onRowClick={onRowClick}
          />
        )
      })}
    </div>
  )
}

