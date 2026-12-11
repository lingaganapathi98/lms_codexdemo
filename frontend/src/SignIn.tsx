import { useState, type FormEvent } from 'react'
import axios from 'axios'
import './registration.css'

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '', userType: '' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setMessage(''); setPending(true)
    try {
      const result = await axios.post('/api/sign-in', form)
      if (result.data.userType === 'student') window.location.assign('/student/courses')
      else { setMessage('In progress'); setForm({ ...form, password: '' }) }
    } catch (err) { setError(axios.isAxiosError(err) && typeof err.response?.data?.error === 'string' ? err.response.data.error : 'Sign in is unavailable.') }
    finally { setPending(false) }
  }
  return <main className="registration-page"><div className="registration-card">
    <a className="registration-back" href="/">← Back to home</a><h1>Login Screen</h1>
    <form onSubmit={submit}>
      <label htmlFor="email">Email</label><input id="email" type="email" required maxLength={255} autoComplete="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <label htmlFor="password">Password</label><input id="password" type="password" required maxLength={128} autoComplete="current-password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <label htmlFor="userType">User Type</label><select id="userType" required value={form.userType} onChange={e => setForm({ ...form, userType: e.target.value })}><option value="">Select a user type</option><option value="student">student</option><option value="faculty">faculty</option><option value="admin">admin</option></select>
      {error && <p className="form-error" role="alert">{error}</p>}{message && <p role="status">{message}</p>}
      <button className="button button-dark" disabled={pending} type="submit">{pending ? 'Signing in…' : 'Submit'}</button>
    </form><p><a href="/registration">New user? Create account</a></p>
  </div></main>
}
