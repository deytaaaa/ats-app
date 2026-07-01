'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

type ToastType = 'success' | 'error'

export type ToastOptions = {
  type: ToastType
  title: string
  message?: string
}

type ToastContextValue = {
  toast: (options: ToastOptions) => void
}

const ToastContext = React.createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = React.useState<ToastOptions | null>(null)

  React.useEffect(() => {
    if (!current) return

    const t = window.setTimeout(() => {
      setCurrent(null)
    }, 3000)

    return () => window.clearTimeout(t)
  }, [current])





  const api = React.useMemo<ToastContextValue>(
    () => ({
      toast: (options: ToastOptions) => setCurrent(options),
    }),
    []
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      {current && (

        <div className="fixed top-4 right-4 z-50">
          <div
            className={cn(
              'min-w-[280px] max-w-[360px] rounded-xl border shadow-md bg-white p-4',
              current.type === 'success' ? 'border-blue-200' : 'border-red-200'
            )}
          >
            <div className="text-sm font-semibold text-gray-900">
              {current.title}
            </div>
            {current.message && (
              <div className="mt-1 text-sm text-gray-600">{current.message}</div>
            )}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

