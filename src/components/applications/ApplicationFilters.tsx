'use client'

import * as React from 'react'

import type { ApplicationStatus, LocationType, Priority } from '../../types/application'

import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'

const STATUS_OPTIONS: ApplicationStatus[] = [
  'Saved',
  'Applied',
  'Phone Screen',
  'Interview',
  'Offer',
  'Rejected',
]

const LOCATION_TYPES: LocationType[] = ['Remote', 'Hybrid', 'On-site']

const PRIORITY_OPTIONS: Priority[] = ['Low', 'Medium', 'High']

export type ApplicationsFilters = {
  search: string
  status: ApplicationStatus | 'All'
  locationType: LocationType | 'All'
  from?: string
  to?: string
  priority?: Priority | 'All'
}

export default function ApplicationFilters({
  value,
  onChange,
}: {
  value: ApplicationsFilters
  onChange: (next: ApplicationsFilters) => void
}) {
  const update = (patch: Partial<ApplicationsFilters>) => {
    onChange({
      ...value,
      ...patch,
    })
  }

  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <div className="text-sm font-medium text-gray-900 mb-1">Search</div>
          <Input
            value={value.search}
            onChange={(e) => update({ search: e.target.value })}
            placeholder="Company or role"
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Status</div>
          <Select
            value={value.status}
            onChange={(e) => update({ status: e.target.value as ApplicationsFilters['status'] })}
            options={[
              { value: 'All', label: 'All' },
              ...STATUS_OPTIONS.map((s) => ({ value: s, label: s })),
            ]}
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Location</div>
          <Select
            value={value.locationType}
            onChange={(e) =>
              update({
                locationType: e.target.value as ApplicationsFilters['locationType'],
              })
            }
            options={[
              { value: 'All', label: 'All' },
              ...LOCATION_TYPES.map((lt) => ({ value: lt, label: lt })),
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Priority</div>
          <Select
            value={value.priority ?? 'All'}
            onChange={(e) =>
              update({ priority: e.target.value as ApplicationsFilters['priority'] })
            }
            options={[
              { value: 'All', label: 'All' },
              ...PRIORITY_OPTIONS.map((p) => ({ value: p, label: p })),
            ]}
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">From</div>
          <Input
            type="date"
            value={value.from ?? ''}
            onChange={(e) => update({ from: e.target.value || undefined })}
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">To</div>
          <Input
            type="date"
            value={value.to ?? ''}
            onChange={(e) => update({ to: e.target.value || undefined })}
          />
        </div>
      </div>
    </Card>
  )
}

