import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-surface rounded-lg card-shadow border border-gray-200 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card