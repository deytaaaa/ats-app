'use client'

import * as React from 'react'

import type { Application, ApplicationStatus } from '../../types/application'

import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

export type StatusHistoryEntry = {
  id?: string
  application_id: string
  old_status: ApplicationStatus | null
  new_status: ApplicationStatus
  created_at: string
}

export default function StatusTimeline({
  application,
  history,
}: {
  application: Application
  history?: StatusHistoryEntry[]
}) {
  const items = React.useMemo(() => {
    const base: StatusHistoryEntry[] =
      history && history.length
        ? history
        : [
            {
              id: 'current',
              application_id: application.id,
              old_status: null,
              new_status: application.status,
              created_at: application.updated_at,
            },
          ]

    return [...base].sort((a, b) =>
      String(a.created_at).localeCompare(String(b.created_at))
    )
  }, [application.id, application.status, application.updated_at, history])

  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <div className="text-sm font-medium text-gray-900 mb-3">Status timeline</div>

      {items.length === 0 ? (
        <div className="text-sm text-gray-600">No status history.</div>
      ) : (
        <div className="space-y-3">
          {items.map((h, idx) => (
            <div key={h.id ?? `${idx}`} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-blue-600" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="primary">{h.new_status}</Badge>
                  <span className="text-xs text-gray-600">
                    {h.created_at ? String(h.created_at).slice(0, 10) : ''}
                  </span>
                </div>
                {h.old_status ? (
                  <div className="text-xs text-gray-600">
                    {h.old_status} → {h.new_status}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

