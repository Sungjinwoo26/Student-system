import React from 'react'
import { motion } from 'framer-motion'
import Avatar from '../ui/Avatar'
import Card from '../ui/Card'

export default function StudentCard({ student }) {
  return (
    <Card className="p-3">
      <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3">
        <Avatar src={student.photoUrl} name={`${student.firstName} ${student.lastName}`} size={56} />
        <div>
          <div className="font-medium">{student.firstName} {student.lastName}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{student.className} • {student.rollNo}</div>
        </div>
      </motion.div>
    </Card>
  )
}
