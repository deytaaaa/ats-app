'use client'

import * as React from 'react'

import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import type { Interview } from '../../types/interview'

export default function InterviewList({
  interviews,
  loading,
  error,
  onAdd,
  onEdit,
  onDelete,
}: {
  interviews: Interview[]
  loading?: boolean
  error?: string | null
  onAdd?: () => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <div className="flex items-center justify-between mb-3 gap-3">
        <div>
          <div className="text-base font-semibold text-gray-900">Interviews</div>
          <div className="text-xs text-gray-500">Track upcoming and past interviews</div>
        </div>
        {onAdd ? (
          <Button type="button" variant="primary" onClick={onAdd}>
            Add
          </Button>
        ) : null}
      </div>

      {loading ? <div className="text-sm text-gray-500">Loading...</div> : null}
      {error ? <div className="text-sm text-red-600">{error}</div> : null}

      {!loading && !error ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Date</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Type</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Interviewer</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">Outcome</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {interviews.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-sm text-gray-500">
                    No interviews found.
                  </td>
                </tr>
              ) : (
                interviews.map((i) => (
                  <tr key={i.id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 text-sm text-gray-900">
                      {i.interview_date ? String(i.interview_date).slice(0, 10) : '-'}
                    </td>
                    <td className="py-3 pr-4 text-sm text-gray-900">{i.type ?? '-'}</td>
                    <td className="py-3 pr-4 text-sm text-gray-600">{i.interviewer_name ?? '-'}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                        {i.outcome ?? 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex justify-end gap-2">
                        {onEdit ? (
                          <Button type="button" variant="primary" onClick={() => onEdit(i.id)}>
                            Edit
                          </Button>
                        ) : null}
                        {onDelete ? (
                          <Button type="button" variant="secondary" onClick={() => onDelete(i.id)}>
                            Delete
                          </Button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : null}
    </Card>
  )
}