import '../styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'My App',
  description: 'Scaffolded Next.js + Tailwind app'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  )
}
