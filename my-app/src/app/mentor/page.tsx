import Link from 'next/link'
import React from 'react'

export default function MentorDashboard(){
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Mentor Dashboard</h1>
      <p className="text-gray-600 mt-2">Actions</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/mentor/hire-students" className="p-4 bg-white rounded shadow">Hire Students</Link>
        <Link href="/discussion" className="p-4 bg-white rounded shadow">Chat with Students</Link>
        <Link href="/mentor/add-event" className="p-4 bg-white rounded shadow">Add Event</Link>
      </div>
    </div>
  )
}

