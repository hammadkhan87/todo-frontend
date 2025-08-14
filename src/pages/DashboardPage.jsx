import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useTodos } from '../context/TodoContext'
import Layout from '../components/layout/Layout'
import TodoForm from '../components/todo/TodoForm'
import TodoList from '../components/todo/TodoList'
import TodoFilter from '../components/todo/TodoFilter'
import TodoStats from '../components/todo/TodoStats'

const DashboardPage = () => {
  const { user } = useAuth()
  const { todos, loading, refreshTodos } = useTodos()

  useEffect(() => {
    // Always refresh todos when dashboard loads
    refreshTodos()
  }, [])

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto px-4 py-8"
      >
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Welcome back, {user?.name || 'User'}! 👋
          </h1>
          <p className="text-xl text-gray-600">
            Let's get things done today
          </p>
        </motion.div>

        <TodoStats />
        <TodoForm />
        <TodoFilter />
        <TodoList />
      </motion.div>
    </Layout>
  )
}

export default DashboardPage