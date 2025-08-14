import React from 'react'
import { motion } from 'framer-motion'
import { useTodos } from '../../context/TodoContext'

const TodoStats = () => {
  const { todos } = useTodos()
  
  const totalTodos = todos.length
  const completedTodos = todos.filter(todo => todo.completed).length
  const pendingTodos = totalTodos - completedTodos
  const highPriorityTodos = todos.filter(todo => todo.priority === 3 && !todo.completed).length

  const stats = [
    { label: 'Total Tasks', value: totalTodos, color: 'from-blue-500 to-blue-600' },
    { label: 'Completed', value: completedTodos, color: 'from-green-500 to-green-600' },
    { label: 'Pending', value: pendingTodos, color: 'from-yellow-500 to-yellow-600' },
    { label: 'High Priority', value: highPriorityTodos, color: 'from-red-500 to-red-600' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-white/70 backdrop-blur-lg rounded-xl p-4 shadow-lg border border-white/20"
        >
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mb-3`}>
            <span className="text-white font-bold text-lg">{stat.value}</span>
          </div>
          <h3 className="text-gray-600 text-sm font-medium">{stat.label}</h3>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default TodoStats