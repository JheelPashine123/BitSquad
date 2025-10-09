"use client"
import { useState, useEffect } from 'react'

export default function ChatRoom({ room = 'general' }: { room?: string }){
  const key = `chat:${room}`
  const [messages, setMessages] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
  })
  const [text, setText] = useState('')

  useEffect(()=>{
    function onStorage(e: StorageEvent){
      if(e.key === key) setMessages(JSON.parse(e.newValue || '[]'))
    }
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  }, [key])

  function send(){
    if(!text.trim()) return
    const next = [...messages, text.trim()]
    setMessages(next)
    localStorage.setItem(key, JSON.stringify(next))
    setText('')
  }

  return (
    <div className="space-y-3">
      <div className="h-48 overflow-y-auto p-3 bg-white border rounded">
        {messages.length === 0 ? <div className="text-sm text-gray-500">No messages yet</div> : messages.map((m,i)=> (
          <div key={i} className="mb-2 text-sm">{m}</div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 rounded border px-3 py-2" />
        <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}
