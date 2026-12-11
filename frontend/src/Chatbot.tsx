import { useState, type FormEvent } from 'react'
import axios from 'axios'
import './chatbot.css'

export default function Chatbot({ t }: { t: (text: string) => string }) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [page, setPage] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = question.trim()
    if (!text) { setError('Enter a question.'); return }
    setPending(true); setError(''); setAnswer(''); setPage(null)
    try {
      const result = await axios.post<{ answer: string; page?: number }>('/api/chatbot', { question: text })
      setAnswer(result.data.answer)
      setPage(result.data.page ?? null)
    } catch {
      setError('The document assistant is currently unavailable. Please try again later.')
    } finally { setPending(false) }
  }

  return <section className="chatbot wrap" id="chatbot" aria-labelledby="chatbot-title">
    <p className="eyebrow">{t("DOCUMENT ASSISTANT")}</p>
    <h2 id="chatbot-title">{t("Ask about the LMS plan.")}</h2>
    <p>{t("Ask a question about the project requirements document.")}</p>
    <p>{t("Try “What is the learner journey?” or “What are the certificate requirements?” Answers are limited to supported question formats.")}</p>
    <form onSubmit={submit}>
      <label htmlFor="chatbot-question">{t("Your question")}</label>
      <textarea id="chatbot-question" required maxLength={1000} value={question} onChange={event => setQuestion(event.target.value)} />
      <button className="button button-dark" type="submit" disabled={pending}>{t(pending ? 'Checking…' : 'Ask')}</button>
    </form>
    {error && <p role="alert" className="form-error">{t(error)}</p>}
    {answer && <div role="status"><h3>{t("Answer")}</h3><p lang="en">{answer}</p>{page !== null && <p>{t('Source: LMSPrd.pdf, page')} {page}</p>}</div>}
  </section>
}
