import React, { useState } from 'react'
import { Send, Plus } from 'lucide-react'
import './AddTodoForm.css'

const AddTodoForm = ({ onAddTodo }) => {
  const [inputValue, setInputValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAddTodo(inputValue)
      setInputValue('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="add-todo-container">
      <form className="add-todo-form" onSubmit={handleSubmit}>
        <div className={`input-container ${isFocused ? 'focused' : ''}`}>
          <button
            type="button"
            className="attach-btn"
            title="Add attachment"
          >
            <Plus size={20} />
          </button>
          
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Type a new task..."
            className="todo-input"
            maxLength={500}
          />
          
          <button
            type="submit"
            className={`send-btn ${inputValue.trim() ? 'active' : ''}`}
            disabled={!inputValue.trim()}
            title="Send task"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
      
      {inputValue.length > 0 && (
        <div className="character-count">
          {inputValue.length}/500
        </div>
      )}
    </div>
  )
}

export default AddTodoForm