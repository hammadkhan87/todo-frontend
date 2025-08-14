import React from 'react'
import { motion } from 'framer-motion'

const Input = ({ 
  label, 
  error, 
  className = '', 
  containerClassName = '',
  ...props 
}) => {
  return (
    <div className={`mb-4 ${containerClassName}`}>
      {label && (
        <motion.label
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </motion.label>
      )}
      
      <motion.input
        whileFocus={{ scale: 1.01 }}
        className={`w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm input-focus bg-white/80 backdrop-blur-sm ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''} ${className}`}
        {...props}
      />
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

export default Input