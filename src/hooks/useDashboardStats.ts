'use client'

import * as React from 'react'

import { createClient } from '../lib/supabase/client'
import type { Application, ApplicationStatus } from '../types/application'

export type DashboardStats = {
  totalApplications: number
  appliedCount: number
  interviewsCount: number
  offersCount: number
  statusDistribution: Array<{ status: ApplicationStatus; count: number }>
  upcomingInterviews: Array<{
    id: string
    application_id: string
    interview_date: string
    type: string
    interviewer_name: string | null
    outcome: string
    company_name: string | null
    job_title: string | null
  }>
  recentApplications: Application[]
}

export function useDashboardStats() {
  const [stats, setStats] = React.useState<DashboardStats | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const fetchStats = React.useCallback(async () => {
    const supabase = createClient()
    setLoading(true)
    setError(null)

    try {
      const { data: authData, error: userErr } = await supabase.auth.getUser()
      if (userErr) throw userErr

      const userId = authData.user?.id
      if (!userId) {
        setStats(null)
        return
      }

      const [
        { count: totalApplications },
        { count: appliedCount },
        { count: interviewsCount },
        { count: offersCount },
      ] = await Promise.all([
        supabase
          .from('applications')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', userId),
        supabase
          .from('applications')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', userId)
          .in('status', ['Applied', 'Phone Screen', 'Interview']),
        supabase
          .from('applications')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', userId)
          .eq('status', 'Interview'),
        supabase
          .from('applications')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', userId)
          .eq('status', 'Offer'),
      ])

      const { data: distRows, error: distErr } = await supabase
        .from('applications')
        .select('status')
        .eq('user_id', userId)

      if (distErr) throw distErr

      const map = new Map<ApplicationStatus, number>()
      ;(distRows ?? []).forEach((r: { status: ApplicationStatus }) => {
        map.set(r.status, (map.get(r.status) ?? 0) + 1)
      })

      const statusDistribution = Array.from(map.entries()).map(([status, count]) => ({
        status,
        count,
      }))

      // Fetch upcoming interviews without join
      const now = new Date()
      const to = new Date(now)
      to.setDate(to.getDate() + 365)

      const { data: upcomingRows, error: upcomingErr } = await supabase
        .from('interviews')
        .select('id, application_id, interview_date, type, interviewer_name, outcome')
        .eq('user_id', userId)
        .gte('interview_date', now.toISOString())
        .lte('interview_date', to.toISOString())
        .order('interview_date', { ascending: true })
        .limit(10)

      if (upcomingErr) throw upcomingErr

      // Fetch application details separately for upcoming interviews
      const upcomingInterviews = await Promise.all(
        (upcomingRows ?? []).map(async (r) => {
          const { data: appData } = await supabase
            .from('applications')
            .select('company_name, job_title')
            .eq('id', r.application_id)
            .maybeSingle()

          return {
            id: String(r.id),
            application_id: String(r.application_id),
            interview_date: String(r.interview_date),
            type: String(r.type),
            interviewer_name: r.interviewer_name ?? null,
            outcome: String(r.outcome),
            company_name: appData?.company_name ?? null,
            job_title: appData?.job_title ?? null,
          }
        })
      )

      const { data: recentRows, error: recentErr } = await supabase
        .from('applications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(5)

      if (recentErr) throw recentErr

      setStats({
        totalApplications: totalApplications ?? 0,
        appliedCount: appliedCount ?? 0,
        interviewsCount: interviewsCount ?? 0,
        offersCount: offersCount ?? 0,
        statusDistribution,
        upcomingInterviews,
        recentApplications: (recentRows ?? []) as Application[],
      })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load dashboard stats')
      setStats(null)
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    stats,
    loading,
    error,
    fetchStats,
  }
}