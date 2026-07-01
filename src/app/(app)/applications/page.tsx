'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useApplications } from '../../../hooks/useApplications'
import ApplicationTable from '../../../components/applications/ApplicationTable'
import ApplicationKanban from '../../../components/applications/ApplicationKanban'
import ViewToggle from '../../../components/applications/ViewToggle'
import ApplicationFilters from '../../../components/applications/ApplicationFilters'
import type { ApplicationStatus, ApplicationsFilters, Priority } from '../../../types/application'

export default function ApplicationsPage() {
  const router = useRouter()
  const {
    applications,
    loading,
    error,
    fetchApplications,
    updateApplication,
  } = useApplications()

  const [view, setView] = React.useState<'table' | 'kanban'>('table')

const [filters, setFilters] = React.useState<Omit<ApplicationsFilters, 'priority'> & { priority: Priority | 'All' }>({
    search: '',
    status: 'All',
    locationType: 'All',
    from: undefined,
    to: undefined,
    priority: 'All',
  })

  React.useEffect(() => {
    fetchApplications({
      search: filters.search,
      status: filters.status === 'All' || filters.status === ''
        ? undefined
        : filters.status as ApplicationStatus,
      location_type: filters.locationType,
      from: filters.from ?? null,
      to: filters.to ?? null,
    })
  }, [fetchApplications, filters.search, filters.status, filters.locationType, filters.from, filters.to])

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-gray-900">Applications</div>
          <div className="text-sm text-gray-600">Manage your job pipeline.</div>
        </div>
        <div className="hidden md:block">
          <ViewToggle value={view} onChange={setView} />
        </div>
      </div>

      <ApplicationFilters
        value={filters as any}
        onChange={(next: ApplicationsFilters & { priority?: Priority | 'All' }) => setFilters(next as any)}
      />

      {error ? <div className="text-sm text-red-600">{error}</div> : null}

      <div className="md:hidden">
        <ViewToggle value={view} onChange={setView} />
      </div>

      {view === 'kanban' ? (
        <ApplicationKanban
          items={applications}
          loading={loading}
          onRowClick={(id: string) => router.push(`/applications/${id}`)}
        />
      ) : (
        <ApplicationTable
          items={applications}
          loading={loading}
          onRowClick={(id: string) => router.push(`/applications/${id}`)}
        />
      )}
    </div>
  )
}