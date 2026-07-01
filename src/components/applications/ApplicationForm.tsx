'use client'

import * as React from 'react'

import type {
  Application,
  ApplicationCreateInput,
  ApplicationStatus,
  LocationType,
  Priority,
} from '../../types/application'

import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'

const STATUS_OPTIONS: ApplicationStatus[] = [

  'Saved',
  'Applied',
  'Phone Screen',
  'Interview',
  'Offer',
  'Rejected',
]

const LOCATION_TYPES: LocationType[] = ['Remote', 'Hybrid', 'On-site']

const PRIORITY_OPTIONS: Priority[] = ['Low', 'Medium', 'High']

const STATUS_DEFAULT: ApplicationStatus = 'Saved'

export default function ApplicationForm({
  initial,
  onSubmit,
  submitting,
  submitLabel,
}: {
  initial?: Partial<Application>
  onSubmit: (input: ApplicationCreateInput) => Promise<void> | void
  submitting?: boolean
  submitLabel?: string
}) {
  const [companyName, setCompanyName] = React.useState(initial?.company_name ?? '')
  const [jobTitle, setJobTitle] = React.useState(initial?.job_title ?? '')
  const [status, setStatus] = React.useState<ApplicationStatus>(
    (initial?.status as ApplicationStatus) ?? STATUS_DEFAULT
  )
  const [dateApplied, setDateApplied] = React.useState(
    initial?.date_applied ? String(initial.date_applied).slice(0, 10) : ''
  )
  const [jobUrl, setJobUrl] = React.useState(initial?.job_url ?? '')
  const [salaryMin, setSalaryMin] = React.useState<string>(
    initial?.salary_min != null ? String(initial.salary_min) : ''
  )
  const [salaryMax, setSalaryMax] = React.useState<string>(
    initial?.salary_max != null ? String(initial.salary_max) : ''
  )
  const [location, setLocation] = React.useState(initial?.location ?? '')
  const [locationType, setLocationType] = React.useState<LocationType | ''>(
    (initial?.location_type as LocationType) ?? ''
  )
  const [contactName, setContactName] = React.useState(initial?.contact_name ?? '')
  const [contactEmail, setContactEmail] = React.useState(initial?.contact_email ?? '')
  const [notes, setNotes] = React.useState(initial?.notes ?? '')
  const [priority, setPriority] = React.useState<Priority>(
    (initial?.priority as Priority) ?? 'Medium'
  )
  const [followUpDate, setFollowUpDate] = React.useState(
    initial?.follow_up_date ? String(initial.follow_up_date).slice(0, 10) : ''
  )

  const [error, setError] = React.useState<string | null>(null)




  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!companyName.trim()) return setError('Company name is required')
    if (!jobTitle.trim()) return setError('Job title is required')

    const toNullableNumber = (v: string) => {
      const trimmed = v.trim()
      if (!trimmed) return null
      const n = Number(trimmed)
      if (!Number.isFinite(n)) return null
      return n
    }

    const input: ApplicationCreateInput = {
      company_name: companyName.trim(),
      job_title: jobTitle.trim(),
      status,
      date_applied: dateApplied ? dateApplied : null,
      job_url: jobUrl.trim() ? jobUrl.trim() : null,
      salary_min: toNullableNumber(salaryMin),
      salary_max: toNullableNumber(salaryMax),
      location: location.trim() ? location.trim() : null,
      location_type: locationType ? (locationType as LocationType) : null,
      contact_name: contactName.trim() ? contactName.trim() : null,
      contact_email: contactEmail.trim() ? contactEmail.trim() : null,
      notes: notes.trim() ? notes.trim() : null,
      priority,
      follow_up_date: followUpDate ? followUpDate : null,
    }

    await onSubmit(input)
  }

  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Company</div>
          <Input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Stripe"
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Job Title</div>
          <Input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g. Frontend Engineer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Status</div>
            <Select
              value={status}
             onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
              options={STATUS_OPTIONS.map((s) => ({ value: s, label: s }))}
            />

          </div>

          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Priority</div>
            <Select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              options={PRIORITY_OPTIONS.map((p) => ({ value: p, label: p }))}
            />
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Date Applied</div>
            <Input type="date" value={dateApplied} onChange={(e) => setDateApplied(e.target.value)} />
          </div>

          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Follow-up Date</div>
            <Input type="date" value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)} />
          </div>
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Job URL</div>
          <Input
            value={jobUrl}
            onChange={(e) => setJobUrl(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Salary Min</div>
            <Input
              value={salaryMin}
              onChange={(e) => setSalaryMin(e.target.value)}
              placeholder="e.g. 90000"
              inputMode="numeric"
            />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Salary Max</div>
            <Input
              value={salaryMax}
              onChange={(e) => setSalaryMax(e.target.value)}
              placeholder="e.g. 120000"
              inputMode="numeric"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Location</div>
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. New York, NY"
            />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Location Type</div>
            <Select
              value={locationType}
              onChange={(e) => setLocationType((e.target.value as LocationType) ?? '')}
              options={[
                { value: '', label: 'None' },
                ...LOCATION_TYPES.map((lt) => ({ value: lt, label: lt })),
              ]}
            />

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Contact Name</div>
            <Input
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Optional"
            />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 mb-1">Contact Email</div>
            <Input
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="Optional"
              type="email"
            />
          </div>
        </div>

        <div>
          <div className="text-sm font-medium text-gray-900 mb-1">Notes</div>
          <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} />
        </div>

        {error ? <div className="text-sm text-red-600">{error}</div> : null}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Saving...' : submitLabel ?? 'Save Application'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

