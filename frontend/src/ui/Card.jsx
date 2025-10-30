import React from 'react'
import { motion } from 'framer-motion'

export default function Card({ children, className = '', ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -4 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow p-4 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
