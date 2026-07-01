'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import type {
  Interview,
  InterviewCreateInput,
  InterviewUpdateInput,
} from '../../../types/interview'
import { Card } from '../../../components/ui/Card'
import { Button } from '../../../components/ui/Button'
import InterviewList from '../../../components/interviews/InterviewList'
import InterviewForm from '../../../components/interviews/InterviewForm'
import { useInterviews } from '../../../hooks/useInterviews'

export default function InterviewsPage() {
  const router = useRouter()
  const [appId, setAppId] = React.useState<string | null>(null)

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setAppId(params.get('application_id'))
  }, [])

  const { interviews, loading, error, fetchInterviews, createInterview, updateInterview, deleteInterview } =
    useInterviews()

  const [showForm, setShowForm] = React.useState(false)
  const [mode, setMode] = React.useState<'create' | 'edit'>('create')
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [upcomingOnly, setUpcomingOnly] = React.useState(true)
  const [formError, setFormError] = React.useState<string | null>(null)

  React.useEffect(() => {
    fetchInterviews({ upcoming: upcomingOnly })
  }, [fetchInterviews, upcomingOnly])

  const current = React.useMemo(() => {
    if (!editingId) return null
    return interviews.find((i) => i.id === editingId) ?? null
  }, [editingId, interviews])

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-gray-900">Interviews</div>
          <div className="text-sm text-gray-600">Track upcoming and past interviews.</div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={upcomingOnly ? 'primary' : 'secondary'}
            onClick={() => { setUpcomingOnly(true); setShowForm(false) }}
          >
            Upcoming
          </Button>
          <Button
            type="button"
            variant={!upcomingOnly ? 'primary' : 'secondary'}
            onClick={() => { setUpcomingOnly(false); setShowForm(false) }}
          >
            Past
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => {
              setMode('create')
              setEditingId(null)
              setFormError(null)
              setShowForm(true)
            }}
          >
            Add
          </Button>
        </div>
      </div>

      {error ? <div className="text-sm text-red-600">{error}</div> : null}

      {showForm === true ? (
        <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="text-sm font-semibold text-gray-900">
              {mode === 'create' ? 'Add interview' : 'Edit interview'}
            </div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => { setShowForm(false); setEditingId(null) }}
            >
              Close
            </Button>
          </div>

          {formError ? (
            <div className="text-sm text-red-600 mb-3">{formError}</div>
          ) : null}

          {!appId && mode === 'create' ? (
            <div className="text-sm text-red-600">
              No application selected. Please open this page from an application detail page.
            </div>
          ) : (
            <InterviewForm
              key={editingId ?? 'new'}
              initial={mode === 'edit' ? (current ?? undefined) : undefined}
              submitting={false}
              onSubmit={async (values: InterviewCreateInput | InterviewUpdateInput) => {
                setFormError(null)
                if (mode === 'create') {
                  if (!appId) {
                    setFormError('Missing application ID.')
                    return
                  }
                  await createInterview({
                    ...(values as Omit<InterviewCreateInput, 'application_id'>),
                    application_id: appId,
                  })
                } else {
                  if (!editingId) return
                  await updateInterview(editingId, values as InterviewUpdateInput)
                }
                setShowForm(false)
                setEditingId(null)
                fetchInterviews({ upcoming: upcomingOnly })
              }}
            />
          )}
        </Card>
    ) : null}
    

      <InterviewList
        interviews={interviews}
        loading={loading}
        error={null}
        onAdd={() => {
          setMode('create')
          setEditingId(null)
          setFormError(null)
          setShowForm(true)
        }}
        onEdit={(id: string) => {
          setMode('edit')
          setEditingId(id)
          setFormError(null)
          setShowForm(true)
        }}
        onDelete={async (id: string) => {
          await deleteInterview(id)
          fetchInterviews({ upcoming: upcomingOnly })
        }}
      />

      <div className="text-xs text-gray-500">
        Tip: To add/edit interviews tied to an application, open this page with an{' '}
        <code>application_id</code> query param.
      </div>
    </div>
  )
}