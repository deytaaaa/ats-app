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
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">
        <div className="text-2xl font-bold text-gray-900">Create account</div>
        <div className="mt-1 text-sm text-gray-600">Get started with ATS for free</div>

        {success ? (
          <div className="mt-6 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
            ✅ Account created! Check your email to confirm your account, then{' '}
            <Link href="/login" className="text-blue-600 hover:underline font-medium">
              log in here
            </Link>
            .
          </div>
        ) : (
          <form onSubmit={handleRegister} className="mt-6 space-y-4">
            <div>
              <div className="text-sm font-medium text-gray-900 mb-1">Email</div>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
              <div>
                <div className="text-sm font-medium text-gray-900 mb-1">Password</div>
                <Input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <div className="mt-1 text-xs text-gray-500">
                  Must be at least 8 characters with letters and numbers
                </div>
              </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>
        )}

        <div className="mt-4 text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-600 hover:underline">
            Log in
          </Link>
        </div>
      </Card>
    </div>
  )
}