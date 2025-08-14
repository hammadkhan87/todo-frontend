import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTodos } from '../../context/TodoContext'
import TodoItem from './TodoItem'
import LoadingSpinner from '../ui/LoadingSpinner'

const TodoList = () => {
  const { todos, loading } = useTodos()

  // Show loading spinner only during initial load when no todos exist
  if (loading && todos.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    )
  }

  if (todos.length === 0 && !loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="text-6xl mb-4">📋</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No todos yet</h3>
        <p className="text-gray-500">Create your first todo to get started!</p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </div>
  )
}

export default TodoList