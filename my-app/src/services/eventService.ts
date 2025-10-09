export interface EventItem {
  id: string
  title: string
  date: string
}

export function listEvents(): EventItem[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem('events') || '[]') as EventItem[]
  } catch {
    return []
  }
}

export function addEvent(e: EventItem): void {
  const events = listEvents()
  events.push(e)
  localStorage.setItem('events', JSON.stringify(events))
}
