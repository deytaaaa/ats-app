'use client'

import * as React from 'react'

import { createClient } from '../lib/supabase/client'

export type AuthUser = {
  id: string
  email?: string | null
  user_metadata?: Record<string, unknown> | null
}


export function useAuth() {
  type SupabaseUser = {
    id: string
    email?: string | null
    user_metadata?: Record<string, unknown> | null
  }
  const [user, setUser] = React.useState<AuthUser | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const supabase = createClient()
    let active = true

    supabase.auth
      .getUser()
      .then(({ data }: { data: { user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> | null } | null } }) => {
        if (!active) return
        const u = data.user
        setUser(
          u
            ? {
                id: u.id,
                email: u.email,
                user_metadata: u.user_metadata,
              }
            : null
        )
      })
      .finally(() => {
        if (!active) return
        setLoading(false)
      })

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event: string, session: { user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> } } | null) => {
        if (!active) return
        const u = session?.user
        setUser(
          u
            ? {
                id: u.id,
                email: u.email,
                user_metadata: u.user_metadata,
              }
            : null
        )
      }
    )

    return () => {
      active = false
      subscription.subscription.unsubscribe()
    }
  }, [])

  return { user, loading }
}

