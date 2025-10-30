import { rest } from 'msw'

const students = [
  {
    id: 1,
    rollNo: 'FE-A-01',
    firstName: 'Amit',
    lastName: 'Shah',
    classId: 1,
    className: 'FE-A',
    dob: '2006-02-12',
    email: 'amit@example.com',
    contact: '9876543210',
    photoUrl: '/mock-photos/1.jpg'
  },
  {
    id: 2,
    rollNo: 'FE-A-02',
    firstName: 'Priya',
    lastName: 'Patel',
    classId: 1,
    className: 'FE-A',
    dob: '2006-05-03',
    email: 'priya@example.com',
    contact: '9123456780',
    photoUrl: '/mock-photos/2.jpg'
  },
  {
    id: 3,
    rollNo: 'FE-B-01',
    firstName: 'Rahul',
    lastName: 'Mehta',
    classId: 2,
    className: 'FE-B',
    dob: '2006-08-21',
    email: 'rahul@example.com',
    contact: '9988776655',
    photoUrl: '/mock-photos/3.jpg'
  }
]

export const handlers = [
  // GET /api/students
  rest.get('/api/students', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(students))
  }),

  // GET /api/students/:id
  rest.get('/api/students/:id', (req, res, ctx) => {
    const { id } = req.params
    const s = students.find(x => String(x.id) === String(id))
    if (!s) return res(ctx.status(404), ctx.json({ message: 'Not found' }))
    return res(ctx.status(200), ctx.json(s))
  }),

  // POST /api/students
  rest.post('/api/students', async (req, res, ctx) => {
    const body = await req.json()
    const id = Math.max(...students.map(s => s.id)) + 1
    const newStudent = { id, ...body }
    students.push(newStudent)
    return res(ctx.status(201), ctx.json(newStudent))
  })
]

// Note: edit the `students` array above to change mock data.
