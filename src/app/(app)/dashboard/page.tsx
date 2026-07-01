'use client'

import * as React from 'react'

import StatCard from '../../../components/dashboard/StatCard'

import StatusChart from '../../../components/dashboard/StatusChart'
import RecentActivity from '../../../components/dashboard/RecentActivity'
import { useDashboardStats } from '../../../hooks/useDashboardStats'

export default function DashboardPage() {
  const { stats, loading, error, fetchStats } = useDashboardStats()

  React.useEffect(() => {
    fetchStats()
  }, [fetchStats])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-lg font-semibold text-gray-900">Dashboard</div>
          <div className="text-sm text-gray-600">Track progress across your job search.</div>
        </div>
      </div>

      {error ? (
        <div className="text-sm text-red-600">{error}</div>
      ) : null}

      {loading || !stats ? (
        <div className="text-sm text-gray-600">Loading...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <StatCard title="Total Applications" value={stats.totalApplications} />
            <StatCard title="Applied" value={stats.appliedCount} />
            <StatCard title="Interviews" value={stats.interviewsCount} />
            <StatCard title="Offers" value={stats.offersCount} />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
            <div className="xl:col-span-2">
              <StatusChart data={stats.statusDistribution} />
            </div>
            <div className="xl:col-span-1">
              <div className="space-y-4">
                {/* Upcoming interviews list kept minimal (chart component is status-focused) */}
                <div className="rounded-xl border border-gray-200 bg-white p-6">
                  <div className="text-sm font-medium text-gray-900">
                    Upcoming Interviews
                  </div>
                  <div className="mt-3 space-y-3">
                    {stats.upcomingInterviews.length ? (
                      stats.upcomingInterviews.map((i) => (
                        <div
                          key={i.id}
                          className="border border-gray-200 rounded-lg p-3"
                        >
                          <div className="text-sm font-semibold text-gray-900 truncate">
                            {i.company_name ?? 'Company'}
                          </div>
                          <div className="text-xs text-gray-600 truncate">
                            {i.job_title ?? 'Role'}
                          </div>
                          <div className="mt-1 text-xs text-gray-600">
                            {new Date(i.interview_date).toLocaleDateString()} • {i.type}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-600">No upcoming interviews.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <RecentActivity items={stats.recentApplications} loading={false} />
        </>
      )}
    </div>
  )
}

