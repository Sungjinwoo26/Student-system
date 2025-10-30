import React, { useEffect, useState } from 'react'
import axios from 'axios'
import StudentCard from '../components/StudentCard'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    axios.get('/api/students')
      .then(res => {
        if (mounted) setStudents(res.data)
      })
      .catch(err => console.error(err))
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 md:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded shadow">Total Students: <span className="font-bold">{students.length}</span></div>
            <div className="bg-white p-4 rounded shadow">Classes: <span className="font-bold">3</span></div>
          </div>

          <section className="space-y-3">
            <h3 className="text-lg font-medium">Students</h3>
            {loading ? (
              <div>Loading...</div>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {students.map(s => (
                  <motion.div key={s.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <StudentCard student={s} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        </div>

        <aside className="col-span-1">
          <div className="bg-white p-4 rounded shadow">Placeholder for charts (recharts)</div>
        </aside>
      </div>
    </div>
  )
}
