import React from 'react'
import { motion } from 'framer-motion'
import { useTodos } from '../../context/TodoContext'

const TodoFilter = () => {
  const { filters, setFilter, pagination, setPage } = useTodos()

  const handleFilterChange = (key, value) => {
    setFilter(key, value)
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      setPage(newPage)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/70 backdrop-blur-lg rounded-xl shadow-lg p-6 mb-8 border border-white/20"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={filters?.completed}
            onChange={(e) => handleFilterChange('completed', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm input-focus bg-white/80"
          >
            <option value="">All Tasks</option>
            <option value="false">Pending</option>
            <option value="true">Completed</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <select
            value={filters?.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm input-focus bg-white/80"
          >
            <option value="">All Priorities</option>
            <option value="1">Low Priority</option>
            <option value="2">Medium Priority</option>
            <option value="3">High Priority</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input
            type="text"
            value={filters?.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            placeholder="Search todos..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm input-focus bg-white/80"
          />
        </div>
      </div>
      
      {pagination?.pages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="px-3 py-1 rounded-lg bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
          >
            Previous
          </button>
          
          <span className="text-sm text-gray-600">
            Page {pagination.page} of {pagination.pages}
          </span>
          
          <button
            onClick={() => handlePageChange(pagination?.page + 1)}
            disabled={pagination.page === pagination.pages}
            className="px-3 py-1 rounded-lg bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </motion.div>
  )
}

export default TodoFilter