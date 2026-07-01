'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'
import Sidebar from './Sidebar'

export default function MobileSidebarDrawer({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onOpenChange(false)
    }
    if (!open) return
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  return (
    <div className={cn('md:hidden fixed inset-0 z-50 pointer-events-none', open && 'pointer-events-auto')}>
      <button
        className={cn(
          'absolute inset-0 bg-gray-900/40 opacity-0 transition-opacity',
          open && 'opacity-100'
        )}
        onClick={() => onOpenChange(false)}
        aria-label="Close menu"
      />

      <div
        className={cn(
          'absolute left-0 top-0 h-full w-[240px] bg-gray-50 border-r border-gray-200 transform -translate-x-full transition-transform',
          open && 'translate-x-0'
        )}
      >
        <Sidebar />
      </div>
    </div>
  )
}

