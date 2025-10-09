import Link from 'next/link'
import React from 'react'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-xl w-full p-8 text-center">
        <h1 className="text-4xl font-extrabold mb-6">Welcome to BitSquad</h1>
        <p className="mb-8 text-gray-600">Choose a role to continue</p>

        <div className="grid grid-cols-2 gap-6">
          <Link href="/login?role=student" className="block rounded-lg border border-gray-200 bg-white py-8 px-6 shadow-sm hover:shadow-md">
            <h2 className="text-xl font-semibold">Student</h2>
            <p className="mt-2 text-sm text-gray-500">Sign in to access your student dashboard</p>
          </Link>

          <Link href="/login?role=mentor" className="block rounded-lg border border-gray-200 bg-white py-8 px-6 shadow-sm hover:shadow-md">
            <h2 className="text-xl font-semibold">Mentor</h2>
            <p className="mt-2 text-sm text-gray-500">Go to the mentor dashboard</p>
          </Link>
        </div>
      </div>
    </main>
  )
}
