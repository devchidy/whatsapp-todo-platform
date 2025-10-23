import React, { useState } from 'react'
import { Check, Trash2, Edit3, X, Save } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import './TodoItem.css'

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const handleEdit = () => {
    setIsEditing(true)
    setEditValue(todo.text)
  }

  const handleSave = () => {
    if (editValue.trim() && editValue.trim() !== todo.text) {
      onUpdate(editValue.trim())
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditValue(todo.text)
    setIsEditing(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  const getTimeAgo = (date) => {
    try {
      return formatDistanceToNow(new Date(date), { addSuffix: true })
    } catch (error) {
      return 'just now'
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <button
          className={`check-btn ${todo.completed ? 'checked' : ''}`}
          onClick={onToggle}
          title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && <Check size={14} />}
        </button>

        <div className="todo-text-container">
          {isEditing ? (
            <div className="edit-container">
              <textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className="edit-input"
                autoFocus
                rows={1}
                style={{
                  minHeight: '24px',
                  height: Math.min(100, editValue.split('\n').length * 24) + 'px'
                }}
              />
              <div className="edit-actions">
                <button
                  className="edit-save-btn"
                  onClick={handleSave}
                  disabled={!editValue.trim()}
                  title="Save changes"
                >
                  <Save size={14} />
                </button>
                <button
                  className="edit-cancel-btn"
                  onClick={handleCancel}
                  title="Cancel editing"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="todo-text">{todo.text}</div>
              <div className="todo-meta">
                <span className="todo-time">
                  {getTimeAgo(todo.updatedAt || todo.createdAt)}
                </span>
                {todo.updatedAt && new Date(todo.updatedAt).getTime() !== new Date(todo.createdAt).getTime() && (
                  <span className="edited-indicator">• edited</span>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {!isEditing && (
        <div className="todo-actions">
          <button
            className="action-btn edit-btn"
            onClick={handleEdit}
            title="Edit task"
          >
            <Edit3 size={16} />
          </button>
          <button
            className="action-btn delete-btn"
            onClick={onDelete}
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

export default TodoItem