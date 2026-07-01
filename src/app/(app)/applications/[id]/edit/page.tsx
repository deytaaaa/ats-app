'use client'

import * as React from 'react'

import { useRouter, useParams } from 'next/navigation'

import type {
  Application,
  ApplicationCreateInput,
  ApplicationUpdateInput,
} from '../../../../../types/application'

import { createClient } from '../../../../../lib/supabase/client'

import { Button } from '../../../../../components/ui/Button'
import ApplicationForm from '../../../../../components/applications/ApplicationForm'

export default function EditApplicationPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const applicationId = params?.id

  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [initial, setInitial] = React.useState<Partial<Application> | undefined>(undefined)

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
          throw new Error('Not authenticated')
        }

        const { data: appRow, error: appErr } = await supabase
          .from('applications')
          .select('*')
          .eq('id', applicationId)
          .eq('user_id', userId)
          .single()

        if (appErr) throw appErr

        const mapped: Partial<Application> = {
          id: appRow.id,
          user_id: appRow.user_id,
          company_name: appRow.company_name,
          job_title: appRow.job_title,
          status: appRow.status,
          date_applied: appRow.date_applied ? String(appRow.date_applied) : null,
          job_url: appRow.job_url ?? null,
          salary_min: appRow.salary_min ?? null,
          salary_max: appRow.salary_max ?? null,
          location: appRow.location ?? null,
          location_type: appRow.location_type ?? null,
          contact_name: appRow.contact_name ?? null,
          contact_email: appRow.contact_email ?? null,
          notes: appRow.notes ?? null,
          resume_version: appRow.resume_version ?? null,
          priority: appRow.priority,
          follow_up_date: appRow.follow_up_date ? String(appRow.follow_up_date) : null,
          created_at: String(appRow.created_at),
          updated_at: String(appRow.updated_at),
        }

        if (!cancelled) {
          setInitial(mapped)
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load application')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [applicationId])

  async function handleSubmit(values: ApplicationCreateInput) {
    if (!applicationId) return

    const supabase = createClient()

    const { data: authData, error: userErr } = await supabase.auth.getUser()
    if (userErr) throw userErr

    const userId = authData.user?.id
    if (!userId) throw new Error('Not authenticated')

    // Update scoped by id + user_id for extra safety (RLS should also enforce this)
    const payload: ApplicationUpdateInput = {
      company_name: values.company_name,
      job_title: values.job_title,
      status: values.status,
      date_applied: values.date_applied ?? null,
      job_url: values.job_url ?? null,
      salary_min: values.salary_min ?? null,
      salary_max: values.salary_max ?? null,
      location: values.location ?? null,
      location_type: values.location_type ?? null,
      contact_name: values.contact_name ?? null,
      contact_email: values.contact_email ?? null,
      notes: values.notes ?? null,
      resume_version: values.resume_version ?? null,
      priority: values.priority ?? 'Medium',
      follow_up_date: values.follow_up_date ?? null,
    }

    const { error: updErr } = await supabase
      .from('applications')
      .update({
        ...payload,
        updated_at: new Date().toISOString(),
      })
      .eq('id', applicationId)
      .eq('user_id', userId)

    if (updErr) throw updErr

    router.push(`/app/applications/${applicationId}`)
  }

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
        <Button variant="secondary" onClick={() => router.push('/app/applications')}>
          Back
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-gray-900">Edit Application</div>
          <div className="text-sm text-gray-600">Update your job details and pipeline status.</div>
        </div>
        <Button variant="secondary" onClick={() => router.push('/app/applications')}>
          Back
        </Button>
      </div>

      <ApplicationForm
        initial={initial}
        submitting={false}
        submitLabel="Save Changes"
        onSubmit={async (values) => {
          await handleSubmit(values as ApplicationCreateInput)
        }}
      />
    </div>
  )
}

