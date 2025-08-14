import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const AuthContainer = ({ title, subtitle, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20"
    >
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white mb-2"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-indigo-100"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      
      <div className="p-8">
        {children}
      </div>
      
      <div className="bg-gray-50 px-8 py-6 text-center border-t border-gray-100">
        <p className="text-gray-600">
          {title.includes('Welcome') ? "Don't have an account?" : "Already have an account?"}
          <Link
            to={title.includes('Welcome') ? "/register" : "/login"}
            className="ml-1 text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
          >
            {title.includes('Welcome') ? "Sign up" : "Sign in"}
          </Link>
        </p>
      </div>
    </motion.div>
  )
}

export default AuthContainer