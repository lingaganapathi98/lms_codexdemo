import { useEffect, useState } from 'react'
import axios from 'axios'
import './registration.css'

export default function StudentCourses() {
  const [catalog, setCatalog] = useState<string[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState('')
  useEffect(() => {
    axios.get('/api/student/courses').then(response => { setCatalog(response.data.catalog); setSelected(response.data.selected) })
      .catch(err => setError(err.response?.status === 401 ? 'Please sign in to view your courses.' : err.response?.status === 403 ? 'This page is for students.' : 'Courses are unavailable. Please refresh to try again.'))
      .finally(() => setLoading(false))
  }, [])
  async function add(course: string) {
    setPending(course); setError('')
    try { await axios.post('/api/student/courses', { course }); setSelected(current => [...current, course]) }
    catch { setError('Could not add the course. Please try again.') }
    finally { setPending('') }
  }
  return <main className="registration-page"><div className="registration-card">
    <a className="registration-back" href="/">← Back to home</a><h1>Your courses</h1>
    <p>Add a listed course to your profile. This does not enroll you or grant paid access.</p>
    {loading && <p role="status">Loading courses…</p>}{error && <p role="alert" className="form-error">{error} <a href="/sign-in">Sign in</a></p>}
    <ul>{catalog.map(course => <li key={course}><strong>{course}</strong>{' '}{selected.includes(course) ? 'Added' : <button type="button" disabled={!!pending} onClick={() => add(course)}>Add to profile</button>}</li>)}</ul>
    <button type="button" onClick={async () => { await axios.post('/api/sign-out'); window.location.assign('/sign-in') }}>Sign out</button>
  </div></main>
}
