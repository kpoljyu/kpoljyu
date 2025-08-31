import React, { useState, useCallback, memo } from 'react'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import './styles/App.css'

const App: React.FC = memo(() => {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [messages, setMessages] = useState<Array<{id: string, text: string, isUser: boolean}>>([])

  const handleSendMessage = useCallback((message: string) => {
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      isUser: true
    }
    setMessages(prev => [...prev, newMessage])
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        text: "This is a simulated AI response. In a real implementation, this would connect to an AI API.",
        isUser: false
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1000)
  }, [])

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        messages={messages}
      />
      <ChatArea 
        messages={messages}
        onSendMessage={handleSendMessage}
      />
    </div>
  )
})

App.displayName = 'App'

export default App
