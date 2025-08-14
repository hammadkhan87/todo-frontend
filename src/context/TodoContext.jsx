import React, { createContext, useState, useContext, useEffect } from 'react'
import { todoAPI } from '../services/api'
import { useAuth } from './AuthContext'

const TodoContext = createContext()

export const useTodos = () => {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider')
  }
  return context
}

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const { isAuthenticated, user, loading: authLoading } = useAuth()

  // Fetch todos when user is authenticated
  useEffect(() => {
    console.log('TodoProvider effect - Auth state:', { 
      isAuthenticated, 
      userId: user?.userId, 
      authLoading 
    })
    
    if (!authLoading) {
      if (isAuthenticated && user?.userId) {
        console.log('User authenticated, loading todos...')
        loadTodos()
      } else {
        console.log('User not authenticated, clearing todos')
        setTodos([])
        setLoading(false)
      }
    }
  }, [isAuthenticated, user, authLoading])

  const loadTodos = async () => {
    console.log('Loading todos for user ID:', user?.userId)
    setLoading(true)
    
    try {
      const response = await todoAPI.getTodos()
      console.log('Todos loaded:', response.data.todos?.length || 0, 'items')
      setTodos(response.data.todos || [])
    } catch (error) {
      console.error('Error loading todos:', error.response?.data || error.message)
      // Don't clear existing todos on error
    } finally {
      setLoading(false)
    }
  }

  const createTodo = async (todoData) => {
    try {
      const response = await todoAPI.createTodo(todoData)
      setTodos([response.data.todo, ...todos])
      return response.data.todo
    } catch (error) {
      console.error('Error creating todo:', error)
      throw error
    }
  }

  const updateTodo = async (id, todoData) => {
    try {
      const response = await todoAPI.updateTodo(id, todoData)
      setTodos(todos.map(todo => 
        todo.id === id ? response.data.todo : todo
      ))
      return response.data.todo
    } catch (error) {
      console.error('Error updating todo:', error)
      throw error
    }
  }

  const deleteTodo = async (id) => {
    try {
      await todoAPI.deleteTodo(id)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (error) {
      console.error('Error deleting todo:', error)
      throw error
    }
  }

  const toggleTodo = async (id) => {
    try {
      const response = await todoAPI.toggleTodo(id)
      setTodos(todos.map(todo => 
        todo.id === id ? response.data.todo : todo
      ))
    } catch (error) {
      console.error('Error toggling todo:', error)
      throw error
    }
  }

  const value = {
    todos,
    loading,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    refreshTodos: loadTodos,
  }

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  )
}