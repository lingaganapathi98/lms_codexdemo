import { useEffect, useState } from 'react'
import axios from 'axios'
import './dashboard.css'

type Entry = { label: string; count: number }
type DashboardData = { courses: Entry[]; locations: Entry[] }

function Comparison({ title, items }: { title: string; items: Entry[] }) {
  const highest = Math.max(0, ...items.map(item => item.count))
  const leaders = items.filter(item => item.count === highest).map(item => item.label)
  return <section className="comparison" aria-label={title}>
    <h2>{title}</h2>
    {items.length === 0 ? <p>No registrations yet.</p> : <>
      <p className="comparison-leader">Most registrations: <strong>{leaders.join(', ')}</strong> ({highest}{leaders.length > 1 ? ' each; tied' : ''})</p>
      <ul className="bar-list">{items.map((item, index) => <li key={item.label}>
        <div className="bar-label"><span>{item.label}</span><strong>{item.count}</strong></div>
        <div className="bar-track" aria-hidden="true"><div className={`bar-fill bar-color-${index % 5}`} style={{ width: `${highest ? (item.count / highest) * 100 : 0}%` }} /></div>
      </li>)}</ul>
    </>}
  </section>
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true); setError(false)
    axios.get<DashboardData>('/api/dashboard', { signal: controller.signal })
      .then(response => setData(response.data))
      .catch(() => { if (!controller.signal.aborted) setError(true) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [attempt])
  return <main className="dashboard-page"><div className="dashboard-wrap">
    <a className="dashboard-back" href="/">← Back to home</a>
    <header className="dashboard-header"><div><p className="eyebrow">LEARNING SPACE · INSIGHTS</p><h1>Registration dashboard</h1><p>Location counts include all registrations. Course counts show only older registrations that included a course. Registration does not imply confirmed admission.</p></div>
      <button type="button" onClick={() => setAttempt(value => value + 1)} disabled={loading}>{loading ? 'Loading…' : 'Refresh data'}</button>
    </header>
    {loading && <p role="status">Loading registration counts…</p>}
    {error && <p role="alert">Could not load the latest counts. Check the backend and try again.</p>}
    {!loading && !error && data && <><p className="dashboard-total">Total registrations <strong>{data.locations.reduce((sum, item) => sum + item.count, 0)}</strong></p><div className="dashboard-grid"><Comparison title="By course (older registrations)" items={data.courses} /><Comparison title="By location" items={data.locations} /></div></>}
  </div></main>
}
