import Link from 'next/link'
import React from 'react'

const items = [
  { href: '/student/hackathons', title: 'Hackathons' },
  { href: '/student/scholarships', title: 'Scholarships' },
  { href: '/student/internships', title: 'Internships' },
  { href: '/student/conferences', title: 'Conferences' },
  { href: '/student/calendar', title: 'Calendar' },
  { href: '/student/profile', title: 'Profile' },
]

export default function StudentDashboard() {
  return (
    <div className="p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="text-gray-600 mt-2">Quick access to your student resources</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <Link key={item.href} href={item.href} className="block p-6 bg-white rounded-lg border hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-gray-500">Open {item.title.toLowerCase()}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
