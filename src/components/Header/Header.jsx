import React from 'react'
import { MessageCircle, CheckCircle2, Clock, MoreVertical } from 'lucide-react'
import './Header.css'

const Header = ({ todosCount, activeTodosCount, completedTodosCount }) => {
  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-status">
          <div className="signal-bars">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span className="carrier">WhatsApp Todo</span>
        </div>
        <div className="header-time">{getCurrentTime()}</div>
        <div className="header-battery">
          <div className="battery-icon">
            <div className="battery-level"></div>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="header-avatar">
          <MessageCircle size={24} color="#fff" />
        </div>
        <div className="header-info">
          <h1 className="header-title">My Tasks</h1>
          <div className="header-status-text">
            {todosCount === 0 ? (
              <span>No tasks yet</span>
            ) : (
              <div className="task-stats">
                <span className="stat">
                  <Clock size={12} />
                  {activeTodosCount} active
                </span>
                <span className="stat">
                  <CheckCircle2 size={12} />
                  {completedTodosCount} completed
                </span>
              </div>
            )}
          </div>
        </div>
        <button className="header-menu">
          <MoreVertical size={20} color="#fff" />
        </button>
      </div>
    </header>
  )
}

export default Header