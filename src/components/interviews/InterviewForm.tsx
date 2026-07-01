'use client'

import * as React from 'react'

import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'
import type {
  Interview,
  InterviewCreateInput,
  InterviewUpdateInput,
  InterviewOutcome,
  InterviewType,
} from '../../types/interview'

const TYPE_OPTIONS: InterviewType[] = ['Phone', 'Video', 'On-site', 'Technical', 'Panel']
const OUTCOME_OPTIONS: InterviewOutcome[] = ['Pending', 'Passed', 'Failed']

export default function InterviewForm({
  initial,
  onSubmit,
  submitting,
}: {
  initial?: Partial<Interview>
  onSubmit: (values: InterviewCreateInput | InterviewUpdateInput) => Promise<void> | void
  submitting?: boolean
}) {
  const [form, setForm] = React.useState<{
    interview_date: string
    type: InterviewType
    interviewer_name: string
    notes: string
    outcome: InterviewOutcome
  }>(() => ({
    interview_date: initial?.interview_date ? String(initial.interview_date).slice(0, 10) : '',
    type: (initial?.type as InterviewType) ?? 'Phone',
    interviewer_name: initial?.interviewer_name ?? '',
    notes: initial?.notes ?? '',
    outcome: (initial?.outcome as InterviewOutcome) ?? 'Pending',
  }))

  // Intentionally not syncing state via effect to avoid render-loop lint warnings.
  // Parent should re-mount this form when `initial` changes.






  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          void onSubmit({
            interview_date: form.interview_date ? new Date(form.interview_date).toISOString() : '',
            type: form.type,
            interviewer_name: form.interviewer_name.trim() ? form.interviewer_name.trim() : null,
            notes: form.notes.trim() ? form.notes.trim() : null,
            outcome: form.outcome,
          })
        }}
      >
        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Interview date</div>
          <Input
            type="date"
            value={form.interview_date}
            onChange={(e) => setForm((p) => ({ ...p, interview_date: e.target.value }))}
            required
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Type</div>
          <Select
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value as InterviewType }))}
            options={TYPE_OPTIONS.map((t) => ({ value: t, label: t }))}
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Interviewer</div>
          <Input
            value={form.interviewer_name}
            onChange={(e) => setForm((p) => ({ ...p, interviewer_name: e.target.value }))}
            placeholder="Optional"
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Outcome</div>
          <Select
            value={form.outcome}
            onChange={(e) => setForm((p) => ({ ...p, outcome: e.target.value as InterviewOutcome }))}
            options={OUTCOME_OPTIONS.map((o) => ({ value: o, label: o }))}
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Notes</div>
          <Textarea
            value={form.notes}
            onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
            placeholder="Optional"
            rows={4}
          />
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

