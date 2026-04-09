'use client'

import { useState } from 'react'

export default function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')

    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    const data = await res.json()

    if (res.ok) {
      setStatus('success')
      setEmail('')
      setMessage("You're subscribed! Check your inbox for a welcome email.")
    } else {
      setStatus('error')
      setMessage(data.error ?? 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <p className="rounded-lg bg-green-50 px-5 py-4 text-sm font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">
        {message}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-[oklch(0.45_0.18_250)] focus:ring-2 focus:ring-[oklch(0.45_0.18_250)]/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded-lg bg-[oklch(0.45_0.18_250)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
      </button>
      {status === 'error' && (
        <p className="w-full text-sm text-red-500">{message}</p>
      )}
    </form>
  )
}
