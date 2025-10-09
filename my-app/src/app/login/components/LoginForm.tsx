"use client"
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginForm({ role = 'student' }: { role?: string }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // placeholder: perform real auth here
    if (role === 'mentor') {
      router.push('/mentor')
    } else {
      router.push('/student')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm">Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" type="email" required />
      </div>
      <div>
        <label className="block text-sm">Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" type="password" required />
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
    </form>
  )
}
