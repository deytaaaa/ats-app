'use client'

import * as React from 'react'

import { Card } from '../ui/Card'
import { Button } from '../ui/Button'

export type ViewMode = 'table' | 'kanban'

export default function ViewToggle({
  value,
  onChange,
}: {
  value: ViewMode
  onChange: (next: ViewMode) => void
}) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-2">
      <div className="flex gap-2">
        <Button
          type="button"
          variant={value === 'table' ? 'primary' : 'secondary'}
          onClick={() => onChange('table')}
        >
          Table
        </Button>
        <Button
          type="button"
          variant={value === 'kanban' ? 'primary' : 'secondary'}
          onClick={() => onChange('kanban')}
        >
          Kanban
        </Button>
      </div>
    </Card>
  )
}

