import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTodos } from '../../context/TodoContext'
import Input from '../ui/Input'
import Button from '../ui/Button'

const TodoForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 2,
    due_date: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  
  const { createTodo } = useTodos()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validate = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.trim().length > 255) {
      newErrors.title = 'Title must be less than 255 characters'
    }
    
    if (formData.priority && (formData.priority < 1 || formData.priority > 3)) {
      newErrors.priority = 'Priority must be between 1 and 3'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validate()) return
    
    setLoading(true)
    try {
      await createTodo(formData)
      setFormData({
        title: '',
        description: '',
        priority: 2,
        due_date: '',
      })
    } catch (error) {
      console.error('Failed to create todo:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-6 mb-8 border border-white/20"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-gradient">Create New Todo</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          placeholder="What needs to be done?"
          className="text-lg"
        />
        
        <Input
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details..."
          as="textarea"
          rows="3"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm input-focus bg-white/80"
            >
              <option value={1}>Low Priority</option>
              <option value={2}>Medium Priority</option>
              <option value={3}>High Priority</option>
            </select>
          </div>
          
          <Input
            label="Due Date"
            name="due_date"
            type="datetime-local"
            value={formData.due_date}
            onChange={handleChange}
          />
        </div>
        
        <div className="flex justify-end">
          <Button
            type="submit"
            loading={loading}
            className="px-8 py-3"
          >
            Add Todo
          </Button>
        </div>
      </form>
    </motion.div>
  )
}

export default TodoForm