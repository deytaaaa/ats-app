'use client'

import * as React from 'react'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Button } from '../ui/Button'
import { createClient } from '../../lib/supabase/client'

export default function TopBar({
  title,
  subtitle,
}: {
  title?: string
  subtitle?: string
}) {
  const router = useRouter()
  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      <div>
        {title ? <div className="text-lg font-semibold text-gray-900">{title}</div> : null}
        {subtitle ? <div className="text-sm text-gray-600">{subtitle}</div> : null}
      </div>

      <div className="flex items-center gap-3">
        <Link href="/applications/new" className="hidden sm:inline">
          <Button variant="primary">Add Application</Button>
        </Link>
        <Button
          variant="secondary"
          onClick={() => {
            void handleLogout()
          }}
        >
          Logout
        </Button>
      </div>
    </div>
  )
}


