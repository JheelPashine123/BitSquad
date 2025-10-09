import Link from 'next/link'
export default function Navbar(){
  return (
    <nav className="w-full bg-white shadow-sm px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/">My App</Link>
        <div className="space-x-4">
          <Link href="/login">Login</Link>
          <Link href="/student">Student</Link>
        </div>
      </div>
    </nav>
  )
}
