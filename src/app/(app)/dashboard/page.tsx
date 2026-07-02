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
    <div className="space-y-6 px-1">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Track progress across your job search.</p>
      </div>

      {error ? (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </div>
      ) : null}

      {loading || !stats ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 animate-pulse">
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Applications" value={stats.totalApplications} />
            <StatCard title="Applied" value={stats.appliedCount} />
            <StatCard title="Interviews" value={stats.interviewsCount} />
            <StatCard title="Offers" value={stats.offersCount} />
          </div>

          {/* Charts + Upcoming */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
            <div className="xl:col-span-2 flex flex-col">
              <StatusChart data={stats.statusDistribution} className="flex-1" />
            </div>

            <div className="xl:col-span-1">
              <div className="bg-white border border-gray-200 rounded-xl p-6 h-full">
                <div className="text-base font-semibold text-gray-900 mb-4">
                  Upcoming Interviews
                </div>
                <div className="space-y-3">
                  {stats.upcomingInterviews.length ? (
                    stats.upcomingInterviews.map((i) => (
                      <div
                        key={i.id}
                        className="border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                      >
                        <div className="text-sm font-semibold text-gray-900 truncate">
                          {i.company_name ?? 'Company'}
                        </div>
                        <div className="text-xs text-gray-500 truncate mt-0.5">
                          {i.job_title ?? 'Role'}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                            {i.type}
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(i.interview_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="text-2xl mb-2">📅</div>
                      <div className="text-sm text-gray-500">No upcoming interviews.</div>
                      <div className="text-xs text-gray-400 mt-1">Add interviews from an application page.</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Applications */}
          <RecentActivity items={stats.recentApplications} loading={false} />
        </>
      )}
    </div>
  )
}