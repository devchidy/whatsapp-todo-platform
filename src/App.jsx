import React, { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import TodoList from './components/TodoList/TodoList'
import AddTodoForm from './components/AddTodoForm/AddTodoForm'
import './styles/App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('whatsapp-todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  
  const [filter, setFilter] = useState('all') // all, active, completed

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('whatsapp-todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now() + Math.random(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setTodos(prev => [...prev, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id 
        ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
        : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const updateTodo = (id, newText) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id
        ? { ...todo, text: newText.trim(), updatedAt: new Date() }
        : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed))
  }

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed
      case 'completed':
        return todo.completed
      default:
        return true
    }
  })

  const activeTodosCount = todos.filter(todo => !todo.completed).length
  const completedTodosCount = todos.filter(todo => todo.completed).length

  return (
    <div className="app">
      <div className="app-container">
        <Header 
          todosCount={todos.length}
          activeTodosCount={activeTodosCount}
          completedTodosCount={completedTodosCount}
        />
        
        <main className="app-main">
          <AddTodoForm onAddTodo={addTodo} />
          
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({todos.length})
            </button>
            <button
              className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({activeTodosCount})
            </button>
            <button
              className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedTodosCount})
            </button>
          </div>

          <TodoList
            todos={filteredTodos}
            onToggleTodo={toggleTodo}
            onDeleteTodo={deleteTodo}
            onUpdateTodo={updateTodo}
          />

          {completedTodosCount > 0 && (
            <div className="app-footer">
              <button
                className="clear-completed-btn"
                onClick={clearCompleted}
              >
                Clear {completedTodosCount} completed task{completedTodosCount > 1 ? 's' : ''}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App