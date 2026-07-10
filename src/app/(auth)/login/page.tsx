"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

import { Card } from '../../../components/ui/Card'
import { Input } from '../../../components/ui/Input'
import { Button } from '../../../components/ui/Button'
import { createClient } from '../../../lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return

    setError(null)
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-[#F4F4F1] flex items-center justify-center p-4">
      <Card className="w-full max-w-[420px] bg-white border border-[#E4E3DE] rounded-lg overflow-hidden">
        {/* signature accent bar */}
        <div className="h-[3px] " />

        <div className="p-8">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.15em] text-[#8A8A80]">
            <span className="font-semibold text-[#1F3A34]">ATS</span>
            <span className="text-[#D3D2CB]">/</span>
            <span>Sign in</span>
          </div>

          <h1 className="mt-3 font-serif text-2xl text-[#1A1A17]">Welcome back</h1>
          <p className="mt-1 text-sm text-[#6B6B63]">Log in to your ATS workspace.</p>

          {error ? (
            <div className="mt-4 rounded-md border border-[#F0D4D1] bg-[#FBEAE9] px-3 py-2.5 text-sm text-[#8C2E24]">
              {error}
            </div>
          ) : null}

          {/* perforation divider — ticket-stub nod to the "record" theme */}
          <div className="my-6 border-t border-dashed border-[#D8D7D1]" />

          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#1A1A17]">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="h-11 rounded-md"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#1A1A17]">
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="current-password"
                className="h-11 rounded-md"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full h-11 rounded-md bg-[#1F3A34] text-sm font-medium text-white transition-colors hover:bg-[#16302B]"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 border-t border-[#EDECE7] pt-6 text-sm text-[#6B6B63]">
            New here?{' '}
            <Link href="/register" className="font-medium text-[#1F3A34] hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}