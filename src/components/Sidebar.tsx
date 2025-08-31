import React, { memo } from 'react'
import { Plus, Sparkles, MessageSquare, Settings, LogOut } from 'lucide-react'
import '../styles/Sidebar.css'

interface SidebarProps {
  isDarkMode: boolean
  onToggleDarkMode: () => void
  messages: Array<{id: string, text: string, isUser: boolean}>
}

const Sidebar: React.FC<SidebarProps> = memo(({ isDarkMode, onToggleDarkMode, messages }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="new-chat-btn">
          <Plus size={16} />
          New chat
        </button>
      </div>
      
      <div className="sidebar-content">
        <div className="history-section">
          <div className="history-placeholder">
            History is temporarily unavailable. We're working to restore your history as soon as possible.
          </div>
        </div>
      </div>
      
      <div className="sidebar-footer">
        <button className="upgrade-btn">
          <Sparkles size={16} />
          Upgrade to Plus
          <span className="new-badge">NEW</span>
        </button>
        
        <button className="theme-btn" onClick={onToggleDarkMode}>
          <MessageSquare size={16} />
          {isDarkMode ? 'Light mode' : 'Dark mode'}
        </button>
        
        <button className="settings-btn">
          <Settings size={16} />
          Updates & FAQ
        </button>
        
        <button className="logout-btn">
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </div>
  )
})

Sidebar.displayName = 'Sidebar'

export default Sidebar
