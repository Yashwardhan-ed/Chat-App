import React from 'react'

const mockMessages = [
  { id: 1, from: 'them', text: 'Hey! How are you doing?', time: '10:01 AM' },
  { id: 2, from: 'me', text: "I'm good — working on the project. You?", time: '10:03 AM' },
  { id: 3, from: 'them', text: "Nice! Let's sync later.", time: '10:05 AM' },
]

function Chatbox() {

  const [messages, setMessages] = React.useState(mockMessages);
  const [newMessage, setNewMessage] = React.useState("");
  const handleSendMessage = () => {
    if(newMessage.trim() === "") return;
    const message = {
      id: message.length + 1,
      from: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages([...messages, message]);
    setNewMessage("");
  }
  return (
    <div className="flex flex-col w-full max-w-full max-h-full bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">A</div>
          <div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Alice</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Online</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 3a1 1 0 01.894.553l.382.765a1 1 0 00.79.553l.85.106a1 1 0 01.6 1.705l-.615.616a1 1 0 000 1.414l.615.616a1 1 0 01-.6 1.705l-.85.106a1 1 0 00-.79.553l-.382.765A1 1 0 0110 17a1 1 0 01-.894-.553l-.382-.765a1 1 0 00-.79-.553l-.85-.106a1 1 0 01-.6-1.705l.615-.616a1 1 0 000-1.414l-.615-.616A1 1 0 014.6 6.683l.85-.106a1 1 0 00.79-.553l.382-.765A1 1 0 0110 3z" />
            </svg>
          </button>
          <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a1 1 0 10-2 0v1.083A6 6 0 006 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50 dark:bg-gray-900">
        {mockMessages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`${m.from === 'me' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100'} max-w-[70%] p-3 rounded-lg shadow-sm` }>
              <div className="text-sm">{m.text}</div>
              <div className={`text-[11px] mt-2 ${m.from === 'me' ? 'text-indigo-100' : 'text-gray-400'}`}>{m.time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Input area */}
      <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828L18 9.828M7 13l-4 4m0 0l4-4m-4 4V9" />
            </svg>
          </button>
          <input
            className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:outline-none"
            placeholder="Type a message"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white"
            onClick={handleSendMessage}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Chatbox
