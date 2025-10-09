import { useState, useEffect } from 'react'

export default function useFetchEvents(){
  const [events, setEvents] = useState<any[]>([])
  useEffect(()=>{
    // placeholder: fetch events
  }, [])
  return { events, setEvents }
}
