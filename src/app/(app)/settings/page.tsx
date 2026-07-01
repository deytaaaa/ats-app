'use client'

import * as React from 'react'

import { useRouter } from 'next/navigation'

import { useAuth } from '../../../hooks/useAuth'
import { createClient } from '../../../lib/supabase/client'

import { Card } from '../../../components/ui/Card'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { EmptyState } from '../../../components/ui/EmptyState'

export default function SettingsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()

  const derivedName = React.useMemo(() => {
    const fullName = user?.user_metadata?.full_name
    return typeof fullName === 'string' ? fullName : ''
  }, [user])

  const [name, setName] = React.useState(derivedName)

  // Avoid syncing state in an effect to satisfy strict React eslint rules.
  // If the user metadata changes during the session, the input will keep its current value.

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/app')
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="text-lg font-semibold text-gray-900">Settings</div>
        <div className="text-sm text-gray-600">Manage your account preferences.</div>
      </div>

      {loading ? <div className="text-sm text-gray-600">Loading...</div> : null}

      {!loading ? (
        user ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
              <div className="text-sm font-medium text-gray-900 mb-3">Profile</div>

              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-600 mb-1">Email</div>
                  <Input value={user.email ?? ''} disabled />
                </div>

                <div>
                  <div className="text-xs text-gray-600 mb-1">Full name</div>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                </div>

                <div>
                  <div className="text-xs text-gray-600 mb-1">Saved locally</div>
                  <div className="text-sm text-gray-500">No profile update implemented (UI placeholder).</div>
                </div>
              </div>
            </Card>

            <Card className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
              <div className="text-sm font-medium text-gray-900 mb-3">Account</div>

              <div className="space-y-3">
                <div className="text-sm text-gray-700">Signed in as {user.email}</div>
                <Button type="button" variant="secondary" onClick={() => void signOut()}>
                  Sign out
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          <EmptyState
            title="Not signed in"
            description="Please sign in to access your settings."
            action={
              <Button type="button" variant="primary" onClick={() => router.push('/app/auth/login')}>
                Go to login
              </Button>
            }
          />
        )
      ) : null}
    </div>
  )
}

