'use client'

import * as React from 'react'

import { createClient } from '../lib/supabase/client'
import type {
  Application,
  ApplicationCreateInput,
  ApplicationUpdateInput,
} from '../types/application'
import type {
  ApplicationStatus,
  LocationType,
  Priority,
} from '../types/application'

export type ApplicationsQuery = {
  search?: string
  status?: ApplicationStatus | 'All'
  location_type?: LocationType | 'All'
  from?: string | null
  to?: string | null
  page?: number
  pageSize?: number
}

type SupabaseApplication = Omit<Application, 'user_id'> & { user_id: string }

function mapRow(row: SupabaseApplication): Application {
  return {
    ...row,
    salary_min: row.salary_min ?? null,
    salary_max: row.salary_max ?? null,
    date_applied: row.date_applied ? String(row.date_applied) : null,
    job_url: row.job_url ?? null,
    location: row.location ?? null,
    location_type: (row.location_type as LocationType | null) ?? null,
    contact_name: row.contact_name ?? null,
    contact_email: row.contact_email ?? null,
    notes: row.notes ?? null,
    resume_version: row.resume_version ?? null,
    follow_up_date: row.follow_up_date ? String(row.follow_up_date) : null,
    priority: (row.priority as Priority) ?? 'Medium',
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  }
}

export function useApplications() {
  const [applications, setApplications] = React.useState<Application[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const fetchApplications = React.useCallback(async (query: ApplicationsQuery = {}) => {
    const supabase = createClient()
    setLoading(true)
    setError(null)

    try {
      const {
        search,
        status = 'All',
        location_type = 'All',
        from,
        to,
        page = 1,
        pageSize = 20,
      } = query

      const { data: authData, error: userErr } = await supabase.auth.getUser()
      if (userErr) throw userErr

      const userId = authData.user?.id
      if (!userId) {
        setApplications([])
        return
      }

      let q = supabase
        .from('applications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (status !== 'All') q = q.eq('status', status)
      if (location_type !== 'All') q = q.eq('location_type', location_type)

      if (from) q = q.gte('date_applied', from)
      if (to) q = q.lte('date_applied', to)

      if (search && search.trim().length > 0) {
        const term = `%${search.trim()}%`
        q = q.or(`company_name.ilike.${term},job_title.ilike.${term}`)
      }

      const fromIndex = (page - 1) * pageSize
      const toIndex = fromIndex + pageSize - 1

      const { data, error: queryErr } = await q.range(fromIndex, toIndex)
      if (queryErr) throw queryErr

      const rows = (data ?? []) as unknown as SupabaseApplication[]
      setApplications(rows.map(mapRow))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load applications')
    } finally {
      setLoading(false)
    }
  }, [])

  const createApplication = React.useCallback(
    async (input: ApplicationCreateInput) => {
      const supabase = createClient()
      setError(null)
      const { data: authData, error: userErr } = await supabase.auth.getUser()
      if (userErr) throw userErr

      const userId = authData.user?.id
      if (!userId) throw new Error('Not authenticated')

      const payload: Record<string, unknown> = {
        user_id: userId,
        company_name: input.company_name,
        job_title: input.job_title,
        status: input.status,
        date_applied: input.date_applied ?? null,
        job_url: input.job_url ?? null,
        salary_min: input.salary_min ?? null,
        salary_max: input.salary_max ?? null,
        location: input.location ?? null,
        location_type: input.location_type ?? null,
        contact_name: input.contact_name ?? null,
        contact_email: input.contact_email ?? null,
        notes: input.notes ?? null,
        resume_version: input.resume_version ?? null,
        priority: input.priority,
        follow_up_date: input.follow_up_date ?? null,
      }

      const { data, error } = await supabase
        .from('applications')
        .insert(payload)
        .select('*')
        .single()

      if (error) throw error

      return mapRow(data as unknown as SupabaseApplication)
    },
    []
  )

  const updateApplication = React.useCallback(
    async (id: string, patch: ApplicationUpdateInput) => {
      const supabase = createClient()
      setError(null)

      const { data: existing, error: existingErr } = await supabase
        .from('applications')
        .select('id,status')
        .eq('id', id)
        .single()

      if (existingErr) throw existingErr

      const oldStatus = existing?.status as ApplicationStatus | undefined

      const { data, error } = await supabase
        .from('applications')
        .update({
          ...patch,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select('*')
        .single()

      if (error) throw error

      const newStatus = (patch.status ?? (data as Partial<Application> & { status?: ApplicationStatus }).status) as ApplicationStatus | undefined

      if (oldStatus && newStatus && oldStatus !== newStatus) {
        const { error: histErr } = await supabase
          .from('status_history')
          .insert({
            application_id: id,
            old_status: oldStatus,
            new_status: newStatus,
          })

        if (histErr) throw histErr
      }

      return mapRow(data as unknown as SupabaseApplication)
    },
    []
  )

  const deleteApplication = React.useCallback(async (id: string) => {
    const supabase = createClient()
    setError(null)

    const { error } = await supabase.from('applications').delete().eq('id', id)
    if (error) throw error
  }, [])

  return {
    applications,
    loading,
    error,
    fetchApplications,
    createApplication,
    updateApplication,
    deleteApplication,
  }
}

