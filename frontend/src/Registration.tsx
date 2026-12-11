import { useState, type FormEvent } from 'react'
import axios from 'axios'
import './registration.css'

export default function Registration() {
  const [form, setForm] = useState({ name: '', email: '', location: '', userType: '', remarks: '', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(''); setMessage('')
    const values = { ...form, name: form.name.trim(), email: form.email.trim(), location: form.location.trim() }
    if (!values.name || !/^[\p{L}\p{M} .'-]+$/u.test(values.name)) { setError('Enter a name using letters, spaces, apostrophes or hyphens.'); return }
    if (!values.location) { setError('Enter a location.'); return }
    if (!['student', 'faculty', 'admin'].includes(values.userType) || values.remarks.length > 2000 || values.password.length < 12 || values.password.length > 128) { setError('Choose a user type and enter a password of 12–128 characters.'); return }
    setPending(true)
    try {
      await axios.post('/api/registrations', values)
      setMessage('Registration submitted successfully.')
      setForm({ name: '', email: '', location: '', userType: '', remarks: '', password: '' })
    } catch (err) {
      setError(axios.isAxiosError(err) && typeof err.response?.data?.error === 'string' ? err.response.data.error : 'Could not submit registration. Please try again later.')
    } finally { setPending(false) }
  }

  return <main className="registration-page"><div className="registration-card">
    <a className="registration-back" href="/">← Back to home</a>
    <p className="eyebrow">YOUR NEXT CHAPTER</p><h1>Join the learning space.</h1>
    <p>Tell us a little about yourself to register your interest.</p>
    <form onSubmit={submit}>
      <label htmlFor="name">Name <span aria-hidden="true">*</span></label>
      <input id="name" name="name" required maxLength={255} autoComplete="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
      <input id="email" name="email" type="email" required maxLength={255} autoComplete="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <label htmlFor="location">Location <span aria-hidden="true">*</span></label>
      <input id="location" name="location" required maxLength={200} autoComplete="address-level2" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
      <label htmlFor="userType">User Type <span aria-hidden="true">*</span></label>
      <select id="userType" required value={form.userType} onChange={e => setForm({ ...form, userType: e.target.value })}><option value="">Select a user type</option><option value="student">student</option><option value="faculty">faculty</option><option value="admin">admin</option></select>
      <label htmlFor="password">Password <span aria-hidden="true">*</span></label>
      <input id="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <label htmlFor="remarks">Remarks (optional)</label>
      <textarea id="remarks" maxLength={2000} value={form.remarks} onChange={e => setForm({ ...form, remarks: e.target.value })} />
      {error && <p className="form-error" role="alert">{error}</p>}{message && <p className="form-success" role="status">{message}</p>}
      <button className="button button-dark" disabled={pending} type="submit">{pending ? 'Submitting…' : 'Submit registration'}</button>
    </form>
  </div></main>
}
