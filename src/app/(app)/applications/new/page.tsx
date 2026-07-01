'use client'

import { useRouter } from 'next/navigation'
import { useApplications } from '../../../../hooks/useApplications'
import ApplicationForm from '../../../../components/applications/ApplicationForm'

export default function NewApplicationPage() {
  const router = useRouter()
  const { createApplication, loading } = useApplications()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Add Application</h1>
        <p className="text-sm text-gray-600 mt-1">Track a new job application</p>
      </div>
      <ApplicationForm
        onSubmit={async (values) => {
          try {
            await createApplication(values)
            router.push('/applications')
          } catch (e) {
            console.error('Create error:', e)
            alert(e instanceof Error ? e.message : 'Failed to create application')
          }
        }}
        submitting={loading}
        submitLabel="Create Application"
        initial={undefined}
      />
    </div>
  )
}