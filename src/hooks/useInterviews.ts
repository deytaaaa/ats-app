'use client'

import * as React from 'react'

import { createClient } from '../lib/supabase/client'
import type {
  Interview,
  InterviewCreateInput,
  InterviewUpdateInput,
  InterviewType,
  InterviewOutcome,
} from '../types/interview'

export type InterviewsQuery = {
  upcoming?: boolean | undefined
}

type SupabaseInterview = Omit<Interview, 'user_id'> & { user_id: string }

function mapRow(row: SupabaseInterview): Interview {
  return {
    ...row,
    interview_date: row.interview_date ? String(row.interview_date) : row.interview_date,
    interviewer_name: row.interviewer_name ?? null,
    notes: row.notes ?? null,
  }
}

export function useInterviews() {
  const [interviews, setInterviews] = React.useState<Interview[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const fetchInterviews = React.useCallback(async (query: InterviewsQuery = {}) => {
    const supabase = createClient()
    setLoading(true)
    setError(null)

    try {
      const { data: authData, error: userErr } = await supabase.auth.getUser()
      if (userErr) throw userErr

      const userId = authData.user?.id
      if (!userId) {
        setInterviews([])
        return
      }

      const upcoming = query.upcoming ?? true
      const now = new Date()
      const to = new Date(now)
      to.setDate(to.getDate() + 14)

      let q = supabase
        .from('interviews')
        .select('*')
        .eq('user_id', userId)
        .order('interview_date', { ascending: true })

          if (upcoming === true) {
        q = q.gte('interview_date', now.toISOString())
      } else if (upcoming === false) {
        q = q.lt('interview_date', now.toISOString())
      }
      // if upcoming is undefined, fetch all interviews

      const { data, error: queryErr } = await q
      if (queryErr) throw queryErr

      const rows = (data ?? []) as unknown as SupabaseInterview[]
      setInterviews(rows.map(mapRow))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load interviews')
    } finally {
      setLoading(false)
    }
  }, [])

  const createInterview = React.useCallback(
    async (input: InterviewCreateInput) => {
      const supabase = createClient()
      setError(null)

      const { data: authData, error: userErr } = await supabase.auth.getUser()
      if (userErr) throw userErr

      const userId = authData.user?.id
      if (!userId) throw new Error('Not authenticated')

      const payload: Record<string, unknown> = {
        application_id: input.application_id,
        user_id: userId,
        interview_date: input.interview_date,
        type: input.type,
        interviewer_name: input.interviewer_name ?? null,
        notes: input.notes ?? null,
        outcome: input.outcome ?? 'Pending',
      }

      const { data, error } = await supabase
        .from('interviews')
        .insert(payload)
        .select('*')
        .single()

      if (error) throw error
      return mapRow(data as unknown as SupabaseInterview)
    },
    []
  )

  const updateInterview = React.useCallback(
    async (id: string, patch: InterviewUpdateInput) => {
      const supabase = createClient()
      setError(null)

      const payload: Record<string, unknown> = {
        ...patch,
      }

      // normalize optional fields
      if ('interviewer_name' in payload && payload.interviewer_name === undefined) payload.interviewer_name = null
      if ('notes' in payload && payload.notes === undefined) payload.notes = null
      if ('outcome' in payload && payload.outcome === undefined) payload.outcome = 'Pending'

      const { data, error } = await supabase
        .from('interviews')
        .update(payload)
        .eq('id', id)
        .select('*')
        .single()

      if (error) throw error

      return mapRow(data as unknown as SupabaseInterview)
    },
    []
  )

  const deleteInterview = React.useCallback(async (id: string) => {
    const supabase = createClient()
    setError(null)

    const { error } = await supabase.from('interviews').delete().eq('id', id)
    if (error) throw error
  }, [])

  return {
    interviews,
    loading,
    error,
    fetchInterviews,
    createInterview,
    updateInterview,
    deleteInterview,
  }
}

