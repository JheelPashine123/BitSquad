import React from 'react'
import ChatRoom from '../../components/ChatRoom'

export default function DiscussionPage(){
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Discussion</h1>
      <ChatRoom room="general" />
    </div>
  )
}

