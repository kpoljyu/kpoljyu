import React, { useState, useRef, useEffect, memo } from 'react'
import { Send, Lightbulb, Zap, AlertTriangle } from 'lucide-react'
import '../styles/ChatArea.css'

interface ChatAreaProps {
  messages: Array<{id: string, text: string, isUser: boolean}>
  onSendMessage: (message: string) => void
}

const ChatArea: React.FC<ChatAreaProps> = memo(({ messages, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('')
  const [showWelcome, setShowWelcome] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (messages.length > 0) {
      setShowWelcome(false)
    }
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim())
      setInputValue('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="chat-area">
      {showWelcome ? (
        <div className="welcome-screen">
          <h1 className="welcome-title">ChatGPT</h1>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Lightbulb size={24} />
              </div>
              <h3>Examples</h3>
              <ul>
                <li>"Explain quantum computing in simple terms"</li>
                <li>"Got any creative ideas for a 10 year old's birthday?"</li>
                <li>"How do I make an HTTP request in Javascript?"</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Zap size={24} />
              </div>
              <h3>Capabilities</h3>
              <ul>
                <li>Remembers what user said earlier in the conversation</li>
                <li>Allows user to provide follow-up corrections</li>
                <li>Trained to decline inappropriate requests</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <AlertTriangle size={24} />
              </div>
              <h3>Limitations</h3>
              <ul>
                <li>May occasionally generate incorrect information</li>
                <li>May occasionally produce harmful instructions or biased content</li>
                <li>Limited knowledge of world and events after 2021</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="messages-container">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.isUser ? 'user' : 'ai'}`}>
              <div className="message-content">
                {message.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      )}
      
      <div className="input-container">
        <form onSubmit={handleSubmit} className="input-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Send a message..."
            className="message-input"
          />
          <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
            <Send size={16} />
          </button>
        </form>
        <div className="footer-text">
          © 2023 OpenAI. Terms of use | Privacy policy
        </div>
      </div>
    </div>
  )
})

ChatArea.displayName = 'ChatArea'

export default ChatArea
