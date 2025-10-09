import "../styles/globals.css";

export const metadata = {
  title: 'BitSquad',
  description: 'Next + TypeScript + Tailwind scaffold'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-slate-900">
        {children}
      </body>
    </html>
  )
}
