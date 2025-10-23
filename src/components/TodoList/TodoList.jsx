import React from 'react'
import TodoItem from '../TodoItem/TodoItem'
import { ClipboardList, CheckCircle } from 'lucide-react'
import './TodoList.css'

const TodoList = ({ todos, onToggleTodo, onDeleteTodo, onUpdateTodo }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <div className="empty-icon">
          <ClipboardList size={48} />
        </div>
        <h3 className="empty-title">No tasks found</h3>
        <p className="empty-message">
          Add your first task to get started organizing your day!
        </p>
      </div>
    )
  }

  const completedTodos = todos.filter(todo => todo.completed)
  const activeTodos = todos.filter(todo => !todo.completed)

  return (
    <div className="todo-list">
      {/* Active Todos */}
      {activeTodos.length > 0 && (
        <div className="todo-section">
          <div className="section-header">
            <h3 className="section-title">
              Active Tasks ({activeTodos.length})
            </h3>
          </div>
          <div className="todo-items">
            {activeTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={() => onToggleTodo(todo.id)}
                onDelete={() => onDeleteTodo(todo.id)}
                onUpdate={(newText) => onUpdateTodo(todo.id, newText)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Completed Todos */}
      {completedTodos.length > 0 && (
        <div className="todo-section">
          <div className="section-header">
            <CheckCircle size={16} className="section-icon" />
            <h3 className="section-title">
              Completed ({completedTodos.length})
            </h3>
          </div>
          <div className="todo-items">
            {completedTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={() => onToggleTodo(todo.id)}
                onDelete={() => onDeleteTodo(todo.id)}
                onUpdate={(newText) => onUpdateTodo(todo.id, newText)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default TodoList