import React from 'react'
import LoginForm from './components/LoginForm'

export default function LoginPage({ searchParams }: { searchParams?: { role?: string } }) {
  const role = searchParams?.role || 'student'
  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Sign in as {role}</h2>
      <LoginForm role={role} />
      {role === 'mentor' && (
        <p className="mt-4 text-sm text-center">
          Don't have an account? <a className="text-blue-600 underline" href="/mentor/signup">Sign up as a mentor</a>
        </p>
      )}
    </div>
  )
}
