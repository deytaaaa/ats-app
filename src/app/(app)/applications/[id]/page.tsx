'use client'

import * as React from 'react'

import { useRouter, useParams } from 'next/navigation'

import type { Application, ApplicationStatus } from '../../../../types/application'
import type { Interview } from '../../../../types/interview'

import { createClient } from '../../../../lib/supabase/client'

import { Card } from '../../../../components/ui/Card'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'

import StatusTimeline, {
  type StatusHistoryEntry,
} from '../../../../components/applications/StatusTimeline'
import InterviewList from '../../../../components/interviews/InterviewList'

export default function ApplicationDetailPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const applicationId = params?.id

  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const [application, setApplication] = React.useState<Application | null>(null)
  const [history, setHistory] = React.useState<StatusHistoryEntry[]>([])
  const [interviews, setInterviews] = React.useState<Interview[]>([])

  React.useEffect(() => {
    if (!applicationId) return

    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)

      try {
        const supabase = createClient()

        const { data: authData, error: userErr } = await supabase.auth.getUser()
        if (userErr) throw userErr

        const userId = authData.user?.id
        if (!userId) {
          if (!cancelled) {
            setError('Not authenticated')
            setApplication(null)
            setHistory([])
            setInterviews([])
          }
          return
        }

        const { data: appRow, error: appErr } = await supabase
          .from('applications')
          .select('*')
          .eq('id', applicationId)
          .eq('user_id', userId)
          .single()

        if (appErr) throw appErr

        const app = appRow as unknown as Application & { created_at: string; updated_at: string }

        const mapped: Application = {
          ...app,
          salary_min: (app.salary_min ?? null) as number | null,
          salary_max: (app.salary_max ?? null) as number | null,
          date_applied: app.date_applied ? String(app.date_applied) : null,
          job_url: app.job_url ?? null,
          location: app.location ?? null,
          location_type: (app.location_type as Application['location_type']) ?? null,
          contact_name: app.contact_name ?? null,
          contact_email: app.contact_email ?? null,
          notes: app.notes ?? null,
          resume_version: app.resume_version ?? null,
          follow_up_date: app.follow_up_date ? String(app.follow_up_date) : null,
          priority: app.priority as Application['priority'],
          created_at: String(app.created_at),
          updated_at: String(app.updated_at),
        }

        const { data: histRows, error: histErr } = await supabase
          .from('status_history')
          .select('*')
          .eq('application_id', applicationId)
          .order('created_at', { ascending: true })

        if (histErr) throw histErr

        const hist = (histRows ?? []) as unknown as StatusHistoryEntry[]

        const { data: interviewRows, error: intErr } = await supabase
          .from('interviews')
          .select('*')
          .eq('application_id', applicationId)
          .order('interview_date', { ascending: true })

        if (intErr) throw intErr

        const mappedInterviews: Interview[] = (interviewRows ?? []).map((r) => {
          const row = r as unknown as {
            interview_date: string | null
            interviewer_name: string | null
            notes: string | null
          } & Omit<Interview, 'interview_date' | 'interviewer_name' | 'notes'>

          const rawDate = row.interview_date
          const interview_date = rawDate ? String(rawDate) : ''

          return {
            ...(row as Omit<Interview, 'interview_date' | 'interviewer_name' | 'notes'>),
            interview_date,
            interviewer_name: row.interviewer_name ?? null,
            notes: row.notes ?? null,
          }
        })

        if (!cancelled) {
          setApplication(mapped)
          setHistory(hist)
          setInterviews(mappedInterviews)
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Failed to load application')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [applicationId])

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="text-sm text-gray-600">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="text-sm text-red-600">{error}</div>
        <Button variant="secondary" onClick={() => router.push('/applications')}>
          Back
        </Button>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="space-y-4">
        <div className="text-sm text-gray-600">Application not found.</div>
        <Button variant="secondary" onClick={() => router.push('/applications')}>
          Back
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-gray-900">{application.company_name}</div>
          <div className="text-sm text-gray-600">{application.job_title}</div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => router.push('/applications')}>
            Back
          </Button>
          <Button variant="primary" onClick={() => router.push(`/applications/${application.id}/edit`)}>
            Edit
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-gray-900 mb-1">Status</div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="primary">{application.status as ApplicationStatus}</Badge>
                <span className="text-xs text-gray-600">
                  Updated: {application.updated_at ? String(application.updated_at).slice(0, 10) : ''}
                </span>
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 mb-1">Priority</div>
              <div className="text-sm text-gray-700">{application.priority}</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-gray-600">Date Applied</div>
              <div className="text-sm text-gray-900">{application.date_applied ?? '—'}</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Follow-up Date</div>
              <div className="text-sm text-gray-900">{application.follow_up_date ?? '—'}</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Salary</div>
              <div className="text-sm text-gray-900">
                {application.salary_min != null || application.salary_max != null
                  ? `${application.salary_min ?? ''}${application.salary_min != null && application.salary_max != null ? ' - ' : ''}${application.salary_max ?? ''}`
                  : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Location</div>
              <div className="text-sm text-gray-900">
                {application.location_type
                  ? `${application.location_type} • ${application.location ?? ''}`.trim()
                  : application.location ?? '—'}
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="text-xs text-gray-600">Contact</div>
              <div className="text-sm text-gray-900">
                {application.contact_name ? application.contact_name : '—'}
                {application.contact_email ? ` (${application.contact_email})` : ''}
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="text-xs text-gray-600">Job URL</div>
              <div className="text-sm text-blue-600">
                {application.job_url ? (
                  <a href={application.job_url} target="_blank" rel="noreferrer">
                    {application.job_url}
                  </a>
                ) : (
                  '—'
                )}
              </div>
            </div>
            {application.notes ? (
              <div className="sm:col-span-2">
                <div className="text-xs text-gray-600">Notes</div>
                <div className="text-sm text-gray-900 whitespace-pre-wrap">{application.notes}</div>
              </div>
            ) : null}
          </div>
        </Card>

        <div className="lg:col-span-1">
          <StatusTimeline application={application} history={history} />
        </div>
      </div>

      <InterviewList
        interviews={interviews}
        loading={false}
        error={null}
        onAdd={() => router.push(`/interviews?application_id=${application.id}`)}
        onEdit={(id) => router.push(`/interviews?application_id=${application.id}&interview_id=${id}`)}
        onDelete={async (id) => {
          const supabase = createClient()
          await supabase.from('interviews').delete().eq('id', id)
          setInterviews((prev) => prev.filter((i) => i.id !== id))
        }}
      />
    </div>
  )
}

