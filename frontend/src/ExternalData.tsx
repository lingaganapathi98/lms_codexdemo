import './external-data.css'
import { useEffect, useState } from 'react'
import axios from 'axios'

type User = {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: { city: string }
  company: { name: string }
}

export default function ExternalData({ t }: { t: (text: string) => string }) {
  const [users, setUsers] = useState<User[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (attempt === 0) return
    const controller = new AbortController()
    setStatus('loading')
    axios.get<User[]>('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
      .then(response => { setUsers(response.data); setStatus('success') })
      .catch(() => { if (!controller.signal.aborted) setStatus('error') })
    return () => controller.abort()
  }, [attempt])

  return (
    <section className="external-data" id="external-data" aria-labelledby="external-title">
      <div className="wrap">
        <p className="eyebrow">{t("EXPLORE THE DATA")}</p>
        <h2 id="external-title">{t("Meet the")} <em>{t("community.")}</em></h2>
        <p className="external-description">{t("Sample user data provided by JSONPlaceholder.")}</p>
        <button className="button button-dark load-users" type="button" disabled={status === 'loading'} onClick={() => setAttempt(value => value + 1)}>
          {t(status === 'loading' ? 'Loading users...' : status === 'error' ? 'Try again' : status === 'success' ? 'Refresh users' : 'Load users')}
        </button>
        {status === 'loading' && <p role="status">{t("Loading users...")}</p>}
        {status === 'error' && <p role="alert">{t("We could not load the user data. Please try again.")}</p>}
        {status === 'success' && (users.length === 0 ? <p>{t("No users found.")}</p> : (
          <div className="table-scroll" role="region" aria-label={t("External users table, scroll horizontally for more columns")} tabIndex={0}>
            <table>
              <caption>{t("Users from JSONPlaceholder")}</caption>
              <thead><tr><th scope="col">{t("Name")}</th><th scope="col">{t("Username")}</th><th scope="col">{t("Email")}</th><th scope="col">{t("City")}</th><th scope="col">{t("Company")}</th><th scope="col">{t("Phone")}</th><th scope="col">{t("Website")}</th></tr></thead>
              <tbody>{users.map(user => <tr key={user.id}><th scope="row">{user.name}</th><td>@{user.username}</td><td>{user.email}</td><td>{user.address.city}</td><td>{user.company.name}</td><td>{user.phone}</td><td>{user.website}</td></tr>)}</tbody>
            </table>
          </div>
        ))}
      </div>
    </section>
  )
}
