'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '../../../components/ui/Card'
import { Input } from '../../../components/ui/Input'
import { Button } from '../../../components/ui/Button'
import { createClient } from '../../../lib/supabase/client'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validate password
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      setLoading(false)
      return
    }

    if (!/[0-9]/.test(password)) {
      setError('Password must contain at least one number')
      setLoading(false)
      return
    }

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#F4F4F1] flex items-center justify-center p-4">
      <Card className="w-full max-w-[420px] bg-white border border-[#E4E3DE] rounded-lg overflow-hidden">
        {/* signature accent bar */}
        <div className="h-[3px]" />

        <div className="p-8">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.15em] text-[#8A8A80]">
            <span className="font-semibold text-[#1F3A34]">ATS</span>
            <span className="text-[#D3D2CB]">/</span>
            <span>New record</span>
          </div>

          <h1 className="mt-3 font-serif text-2xl text-[#1A1A17]">Create your account</h1>
          <p className="mt-1 text-sm text-[#6B6B63]">Set up your ATS workspace — free to start.</p>

          {success ? (
            <div className="mt-6 rounded-md border border-[#CFE3DA] bg-[#EAF3EE] px-4 py-3.5 text-sm">
              <div className="font-medium text-[#1F3A34]">Account created</div>
              <div className="mt-1 text-[#3D5850]">
                Check your email to confirm your account, then{' '}
                <Link href="/login" className="font-medium underline">
                  log in here
                </Link>
                .
              </div>
            </div>
          ) : (
            <>
              {/* perforation divider — ticket-stub nod to the "record" theme */}
              <div className="my-6 border-t border-dashed border-[#D8D7D1]" />

              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#1A1A17]">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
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
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="h-11 rounded-md"
                  />
                  <div className="mt-1.5 text-xs text-[#8A8A80]">
                    Must be at least 8 characters with letters and numbers
                  </div>
                </div>

                {error && (
                  <div className="rounded-md border border-[#F0D4D1] bg-[#FBEAE9] px-3 py-2.5 text-sm text-[#8C2E24]">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading}
                  className="w-full h-11 rounded-md bg-[#1F3A34] text-sm font-medium text-white transition-colors hover:bg-[#16302B]"
                >
                  {loading ? 'Creating account…' : 'Create account'}
                </Button>
              </form>
            </>
          )}

          <div className="mt-6 border-t border-[#EDECE7] pt-6 text-sm text-[#6B6B63]">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-[#1F3A34] hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}