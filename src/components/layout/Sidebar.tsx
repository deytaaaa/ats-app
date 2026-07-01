'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils'

const nav = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/applications', label: 'Applications' },
  { href: '/interviews', label: 'Interviews' },
  { href: '/settings', label: 'Settings' },
]

export default function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'hidden md:flex w-[240px] flex-col bg-white border-r border-gray-200',
        className
      )}
    >
      <div className="px-6 py-6">
        <div className="text-gray-900 font-bold text-xl">ATS</div>
        <div className="text-gray-500 text-sm mt-1">Job Application Tracking</div>
      </div>

      <nav className="px-2 pb-6">
        {nav.map((item) => {
          const active = item.href === '/dashboard'
            ? pathname === '/' || pathname === '/dashboard'
            : pathname?.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'block rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors',
                active && 'bg-blue-50 text-blue-600 font-medium'
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

