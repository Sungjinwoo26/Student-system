import React, { useEffect, useState } from 'react'
import axios from 'axios'
import StudentCard from '../components/StudentCard'

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    axios.get('/api/students')
      .then(res => mounted && setStudents(res.data))
      .catch(console.error)
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Students</h2>
      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {students.map(s => <StudentCard key={s.id} student={s} />)}
        </div>
      )}
    </div>
  )
}
