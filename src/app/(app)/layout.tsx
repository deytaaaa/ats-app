import type { ReactNode } from 'react'

import Sidebar from '../../components/layout/Sidebar'
import TopBar from '../../components/layout/TopBar'

import { createClient } from '../../lib/supabase/server'

export default async function AppLayout({
  children,
}: {
  children: ReactNode
}) {
  // Bind cookies to the Supabase SSR client (session is validated elsewhere).
  await createClient()

  return (
    <div className="min-h-screen bg-white">
      <div className="flex">
        <aside className="hidden md:block w-[240px] border-r border-gray-200">
          <Sidebar />
        </aside>

        <main className="flex-1">
          <TopBar />
          <div className="p-4 md:p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}


