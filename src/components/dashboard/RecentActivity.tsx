'use client'

import * as React from 'react'

import { Card } from '../ui/Card'
import type { Application } from '../../types/application'

export default function RecentActivity({
  items,
  loading,
}: {
  items: Application[]
  loading?: boolean
}) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="text-base font-semibold text-gray-900">Recent Applications</div>
        </div>

        <div className="mt-4">
          {loading ? (
            <div className="text-sm text-gray-500">Loading...</div>
          ) : items.length ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Company</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Role</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Status</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.map((a) => (
                    <tr key={a.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap py-3 pr-4 text-sm font-medium text-gray-900">{a.company_name}</td>
                      <td className="whitespace-nowrap py-3 pr-4 text-sm text-gray-600">{a.job_title}</td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {a.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap py-3 text-sm text-gray-600">
                        {a.date_applied ?? a.created_at?.slice(0, 10)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-sm text-gray-500">No recent applications.</div>
          )}
        </div>
      </div>
    </Card>
  )
}