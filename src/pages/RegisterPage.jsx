import React from 'react'
import { motion } from 'framer-motion'
import AuthContainer from '../components/auth/AuthContainer'
import RegisterForm from '../components/auth/RegisterForm'

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gradient-animate flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <AuthContainer 
          title="Create Account" 
          subtitle="Join us to start managing your tasks"
        >
          <RegisterForm />
        </AuthContainer>
      </motion.div>
    </div>
  )
}

export default RegisterPage