import React from 'react'

const mockChats = [
  {
    id: '1',
    name: 'Family',
    lastMessage: 'Dinner at 8pm?',
    time: '2:34 PM',
    unread: 2,
  },
  {
    id: '2',
    name: 'Project Team',
    lastMessage: 'Pushed the update to the repo',
    time: '11:12 AM',
    unread: 0,
  },
  {
    id: '3',
    name: 'Alice',
    lastMessage: 'See you tomorrow!',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: '1',
    name: 'Family',
    lastMessage: 'Dinner at 8pm?',
    time: '2:34 PM',
    unread: 2,
  },
  {
    id: '2',
    name: 'Project Team',
    lastMessage: 'Pushed the update to the repo',
    time: '11:12 AM',
    unread: 0,
  },
  {
    id: '3',
    name: 'Alice',
    lastMessage: 'See you tomorrow!',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: '1',
    name: 'Family',
    lastMessage: 'Dinner at 8pm?',
    time: '2:34 PM',
    unread: 2,
  },
  {
    id: '2',
    name: 'Project Team',
    lastMessage: 'Pushed the update to the repo',
    time: '11:12 AM',
    unread: 0,
  },
  {
    id: '3',
    name: 'Alice',
    lastMessage: 'See you tomorrow!',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: '1',
    name: 'Family',
    lastMessage: 'Dinner at 8pm?',
    time: '2:34 PM',
    unread: 2,
  },
  {
    id: '2',
    name: 'Project Team',
    lastMessage: 'Pushed the update to the repo',
    time: '11:12 AM',
    unread: 0,
  },
  {
    id: '3',
    name: 'Alice',
    lastMessage: 'See you tomorrow!',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: '1',
    name: 'Family',
    lastMessage: 'Dinner at 8pm?',
    time: '2:34 PM',
    unread: 2,
  },
  {
    id: '2',
    name: 'Project Team',
    lastMessage: 'Pushed the update to the repo',
    time: '11:12 AM',
    unread: 0,
  },
  {
    id: '3',
    name: 'Alice',
    lastMessage: 'See you tomorrow!',
    time: 'Yesterday',
    unread: 0,
  },
]

function MyChats() {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 h-screen max-h-screen flex flex-col">

      <header className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Chats</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">3</span>
      </header>

      <div className="relative mb-4">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1016.65 16.65z" />
          </svg>
        </span>
        <input
          type="search"
          placeholder="Search chats"
          className="w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          aria-label="Search chats"
        />
      </div>

      <ul className="divide-y divide-gray-100 dark:divide-gray-700 overflow-y-auto flex-1">
        {mockChats.map((chat, idx) => (
          <li key={`${chat.id}-${idx}`} className="flex items-center gap-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-md p-2">
            <div className="flex-shrink-0">
              <div className="h-12 w-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">{chat.name.charAt(0)}</div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{chat.name}</p>
                <p className="text-xs text-gray-400">{chat.time}</p>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 && (
              <div className="flex-shrink-0">
                <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-semibold leading-none text-white bg-red-500 rounded-full">{chat.unread}</span>
              </div>
            )}
          </li>
        ))}
      </ul>

    </div>
  )
}

export default MyChats