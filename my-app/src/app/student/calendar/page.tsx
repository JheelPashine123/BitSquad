import React, { useEffect, useState } from 'react'
import { listEvents } from '../../../services/eventService'

export default function CalendarPage(){
  const [events, setEvents] = useState(() => typeof window !== 'undefined' ? listEvents() : [])

  useEffect(()=>{
    function onStorage(e: StorageEvent){
      if(e.key === 'events') setEvents(JSON.parse(e.newValue || '[]'))
    }
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Calendar</h1>
      {events.length === 0 ? <p className="mt-4 text-gray-500">No upcoming events</p> : (
        <ul className="mt-4 space-y-3">
          {events.map((ev:any)=> (
            <li key={ev.id} className="p-3 bg-white rounded border">
              <div className="font-semibold">{ev.title}</div>
              <div className="text-sm text-gray-500">{new Date(ev.date).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

