"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SignupForm(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  function onSubmit(e: React.FormEvent){
    e.preventDefault()
    // placeholder: call API to create mentor
    router.push('/mentor')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" type="email" required />
      </div>
      <div>
        <label className="block text-sm">Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" type="password" required />
      </div>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Create account</button>
    </form>
  )
}
