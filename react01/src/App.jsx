
import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import './App.css'

function App() {
  const [students, setStudents] = useState([])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState('')

  const [editId, setEditId] = useState(null)

  // Get Students
  const getStudents = async () => {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('id', { ascending: false })

    if (error) {
      alert(error.message)
    } else {
      setStudents(data)
    }
  }

  useEffect(() => {
    getStudents()
  }, [])

  // Add or Update Student
  const handleSubmit = async (e) => {
    e.preventDefault()

    const student = {
      name,
      email,
      phone,
      course
    }

    let error

    if (editId) {
      const result = await supabase
        .from('students')
        .update(student)
        .eq('id', editId)

      error = result.error
    } else {
      const result = await supabase
        .from('students')
        .insert([student])

      error = result.error
    }

    if (error) {
      alert(error.message)
      return
    }

    alert(editId ? 'Student Updated!' : 'Student Added!')

    setName('')
    setEmail('')
    setPhone('')
    setCourse('')
    setEditId(null)

    getStudents()
  }

  // Edit Student
  const handleEdit = (student) => {
    setName(student.name)
    setEmail(student.email)
    setPhone(student.phone || '')
    setCourse(student.course || '')
    setEditId(student.id)
  }

  // Delete Student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete?'
    )

    if (!confirmDelete) return

    const { error } = await supabase
      .from('students')
      .delete()
      .eq('id', id)

    if (error) {
      alert(error.message)
    } else {
      alert('Student Deleted!')
      getStudents()
    }
  }

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <div className="form-box">
        <h2>{editId ? 'Update Student' : 'Add Student'}</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          <button type="submit">
            {editId ? 'Update Student' : 'Add Student'}
          </button>

        </form>
      </div>

      <div className="table-box">
        <h2>Student List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>

                <td>
                  <button
                    className="edit"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {students.length === 0 && (
              <tr>
                <td colSpan="6">No Students Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default App
