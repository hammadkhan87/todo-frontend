import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTodos } from '../../context/TodoContext'
import Button from '../ui/Button'

const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description,
    priority: todo.priority,
    due_date: todo.due_date || '',
  })
  
  const { toggleTodo, deleteTodo, updateTodo } = useTodos()

  const handleToggle = async () => {
    await toggleTodo(todo.id)
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(todo.id)
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = async () => {
    try {
      await updateTodo(todo.id, editData)
      setIsEditing(false)
    } catch (error) {
      console.error('Failed to update todo:', error)
    }
  }

  const handleCancel = () => {
    setEditData({
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      due_date: todo.due_date || '',
    })
    setIsEditing(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setEditData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 1: return 'bg-green-100 text-green-800'
      case 2: return 'bg-yellow-100 text-yellow-800'
      case 3: return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 1: return 'Low'
      case 2: return 'Medium'
      case 3: return 'High'
      default: return 'Medium'
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2 }}
      className={`bg-white/70 backdrop-blur-lg rounded-xl shadow-lg p-6 mb-4 border border-white/20 card-hover ${
        todo.completed ? 'opacity-75' : ''
      }`}
    >
      {isEditing ? (
        <div className="space-y-4">
          <input
            name="title"
            value={editData.title}
            onChange={handleChange}
            className="w-full text-xl font-semibold px-3 py-2 border border-gray-300 rounded-lg"
          />
          
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            rows="2"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              name="priority"
              value={editData.priority}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value={1}>Low Priority</option>
              <option value={2}>Medium Priority</option>
              <option value={3}>High Priority</option>
            </select>
            
            <input
              name="due_date"
              type="datetime-local"
              value={editData.due_date}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleToggle}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
              todo.completed 
                ? 'bg-green-500 border-green-500' 
                : 'border-gray-300 hover:border-green-400'
            }`}
          >
            {todo.completed && (
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </motion.button>
          
          <div className="flex-grow">
            <h3 className={`text-lg font-semibold ${
              todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
            }`}>
              {todo.title}
            </h3>
            
            {todo.description && (
              <p className={`mt-2 text-gray-600 ${
                todo.completed ? 'line-through' : ''
              }`}>
                {todo.description}
              </p>
            )}
            
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(todo.priority)}`}>
                {getPriorityText(todo.priority)} Priority
              </span>
              
              {todo.due_date && (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Due: {new Date(todo.due_date).toLocaleDateString()}
                </span>
              )}
              
              <span className="text-xs text-gray-500">
                Created: {new Date(todo.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={handleEdit}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </Button>
            
            <Button variant="ghost" size="sm" onClick={handleDelete}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </Button>
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default TodoItem