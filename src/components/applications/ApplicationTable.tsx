'use client'

import * as React from 'react'

import type { Application } from '../../types/application'

import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

export default function ApplicationTable({
  items,
  onRowClick,
  loading,
}: {
  items: Application[]
  onRowClick?: (id: string) => void
  loading?: boolean
}) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="p-6">
        <div className="text-gray-900 font-semibold text-base mb-4">Applications</div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Company</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Role</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Date Applied</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Salary</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Location</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-4 text-sm text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : items.length ? (
                items.map((a) => (
                  <tr
                    key={a.id}
                    className={`hover:bg-gray-50 ${onRowClick ? 'cursor-pointer' : ''}`}
                    onClick={() => onRowClick?.(a.id)}
                  >
                    <td className="whitespace-nowrap py-3 pr-4 text-sm font-medium text-gray-900">{a.company_name}</td>
                    <td className="whitespace-nowrap py-3 pr-4 text-sm text-gray-600">{a.job_title}</td>
                    <td className="py-3 pr-4">
                      <Badge variant="primary">{a.status}</Badge>
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4 text-sm text-gray-600">
                      {a.date_applied ?? a.created_at?.slice(0, 10)}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4 text-sm text-gray-600">
                      {a.salary_min != null || a.salary_max != null
                        ? `${a.salary_min ?? ''}${a.salary_min != null && a.salary_max != null ? ' - ' : ''}${a.salary_max ?? ''}`
                        : '-'}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4 text-sm text-gray-600">
                      {a.location_type ? `${a.location_type} • ${a.location ?? ''}` : a.location ?? '-'}
                    </td>
                    <td className="whitespace-nowrap py-3 text-sm font-medium text-blue-600 hover:text-blue-700">
                      View
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-4 text-sm text-gray-500">
                    No applications.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}