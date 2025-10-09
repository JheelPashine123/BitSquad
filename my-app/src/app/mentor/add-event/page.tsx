"use client"
import { useState } from 'react'
import { addEvent, EventItem } from '../../../services/eventService'
import { useRouter } from 'next/navigation'

export default function AddEventPage(){
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const router = useRouter()

  function onSubmit(e: React.FormEvent){
    e.preventDefault()
    const ev: EventItem = { id: Date.now().toString(), title, date }
    addEvent(ev)
    router.push('/mentor')
  }

  return (
    <div className="p-8 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Add Event</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm">Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm">Date</label>
          <input value={date} onChange={e=>setDate(e.target.value)} type="datetime-local" className="mt-1 w-full rounded border px-3 py-2" required />
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
      </form>
    </div>
  )
}
