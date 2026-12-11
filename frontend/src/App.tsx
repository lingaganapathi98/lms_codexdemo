import { translate, type Language } from './translations'
import ExternalData from './ExternalData'
import CourseSlider from './CourseSlider'
import Registration from './Registration'
import Dashboard from './Dashboard'
import SignIn from './SignIn'
import StudentCourses from './StudentCourses'
import Chatbot from './Chatbot'
import { useEffect, useState } from 'react'
import './App.css'
import './course-menu.css'

const topics = [
  { number: '01', title: 'Learn at your pace', description: 'Make room for learning in a way that works for your life.' },
  { number: '02', title: 'Build useful skills', description: 'Explore learning designed to help you put knowledge into practice.' },
  { number: '03', title: 'Keep moving forward', description: 'Find your next step, whether you are starting fresh or building on what you know.' },
]

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const t = (text: string) => translate(language, text)
  const [coursesOpen, setCoursesOpen] = useState(false)
  const [meanOpen, setMeanOpen] = useState(false)
  useEffect(() => { document.documentElement.lang = window.location.pathname === '/' ? language : 'en' }, [language])
  if (window.location.pathname === '/registration') return <Registration />
  if (window.location.pathname === '/dashboard') return <Dashboard />
  if (window.location.pathname === '/sign-in') return <SignIn />
  if (window.location.pathname === '/student/courses') return <StudentCourses />
  return (
    <>
      <a className="skip-link" href="#main">{t("Skip to content")}</a>
      <header className="header" id="home">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={t("Learning space home")}><span className="brand-mark" aria-hidden="true">✳</span> learning<span>space.</span></a>
          <nav aria-label={t("Main navigation")}>
            <a href="#courses">{t("Home")}</a>
            <div className="course-menu" onPointerEnter={event => { if (event.pointerType === 'mouse') setCoursesOpen(true) }} onPointerLeave={event => { if (event.pointerType === 'mouse') { setCoursesOpen(false); setMeanOpen(false) } }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) { setCoursesOpen(false); setMeanOpen(false) } }} onKeyDown={event => { if (event.key === 'Escape') { setCoursesOpen(false); setMeanOpen(false); event.currentTarget.querySelector('button')?.focus() } }}>
              <button type="button" className="menu-toggle" aria-expanded={coursesOpen} aria-controls="course-menu" onClick={() => { setCoursesOpen(!coursesOpen); setMeanOpen(false) }}>{t("Courses")} <span aria-hidden="true">▾</span></button>
              {coursesOpen && <div className="course-dropdown" id="course-menu">
                <div className="course-columns">
                <table aria-label={t("Course stacks")}><tbody>
                  <tr onPointerEnter={event => { if (event.pointerType === 'mouse') setMeanOpen(true) }}><td><button type="button" className="mean-toggle" aria-expanded={meanOpen} aria-controls="mean-menu" onClick={() => setMeanOpen(value => !value)}>MEAN stack <span aria-hidden="true">▸</span></button></td></tr>
                  <tr onPointerEnter={event => { if (event.pointerType === 'mouse') setMeanOpen(false) }}><td>MERN stack</td></tr>
                  <tr onPointerEnter={event => { if (event.pointerType === 'mouse') setMeanOpen(false) }}><td>Full stack</td></tr>
                </tbody></table>
                {meanOpen && <table id="mean-menu" className="mean-menu" aria-label={t("MEAN stack technologies")}><tbody>{['Mongo', 'Express', 'Angular', 'Node'].map(item => <tr key={item}><td>{item}</td></tr>)}</tbody></table>}
                </div>
                <a className="course-list-link" href="#courses" onClick={() => { setCoursesOpen(false); setMeanOpen(false) }}>{t("View courses")}</a>
              </div>}
            </div>
            <a href="/registration">{t("Registration")}</a><a href="#external-data">{t("External Data")}</a><a href="#contact">{t("Contact Us")}</a><a href="/sign-in">{t("Sign In")}</a><a href="#chatbot">{t("Ask the PDF")}</a><a href="#help">{t("Help")}</a>
          </nav>
          <a className="header-cta" href="#courses">{t("Explore courses")} <span aria-hidden="true">↗</span></a>
          <div className="language-selector"><label htmlFor="language-select">{language === 'ta' ? 'மொழி' : language === 'de' ? 'Sprache' : language === 'ru' ? 'Язык' : 'Language'}</label><select id="language-select" value={language} onChange={event => setLanguage(event.target.value as Language)}><option value="en" lang="en">English</option><option value="de" lang="de">Deutsch</option><option value="ru" lang="ru">Русский</option><option value="ta" lang="ta">தமிழ்</option></select></div>
        </div>
      </header>
      <main id="main">
        <CourseSlider t={t} language={language} />
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> {t("A LITTLE LEARNING GOES A LONG WAY")}</p>
            <h1 id="hero-title">{t("Make space")}<br />{t("to")} <em>{t("grow.")}</em></h1>
            <p className="hero-text">{t("Curiosity looks good on you. Discover a little more, learn something new, and take your next step with confidence.")}</p>
            <div className="hero-actions"><a className="button button-dark" href="#courses">{t("Explore courses")} <span aria-hidden="true">↗</span></a><a className="text-link" href="#about">{t("Get to know us")} <span aria-hidden="true">↓</span></a></div>
            <div className="hero-note"><span className="note-icon" aria-hidden="true">✳</span><p><strong>{t("For the curious, always.")}</strong><br />{t("A place to keep learning.")}</p></div>
          </div>
          <div className="hero-visual">
            <a className="hero-image image-reveal" href="#about" aria-label={t("Learn more about the learning space")}><img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt={t("A group of learners working together at a table")} /></a>
            <div className="image-tag"><span aria-hidden="true">✳</span><p>{t("GOOD THINGS")}<br /><strong>{t("BEGIN HERE.")}</strong></p></div>
            <p className="image-caption">{t("A SPACE FOR YOUR NEXT CHAPTER")} <span>↗</span></p>
          </div>
        </section>
        <div className="ticker" aria-label={t("Learning for your next chapter")}><div className="wrap ticker-inner"><span>{t("STAY CURIOUS")}</span><span aria-hidden="true">✳</span><span>{t("KEEP GROWING")}</span><span aria-hidden="true">✳</span><span>{t("LEARN FOR YOU")}</span><span aria-hidden="true">✳</span><span>{t("STAY CURIOUS")}</span></div></div>
        <section className="intro wrap" id="about"><div><p className="eyebrow">{t("A PLACE TO BEGIN")}</p><h2>{t("Small steps.")}<br /><em>{t("Big possibilities.")}</em></h2></div><div className="intro-copy"><p>{t("Learning is not just about where you want to go. It is about enjoying the journey along the way.")}</p><a className="text-link" href="#courses">{t("Find your next step")} <span aria-hidden="true">↗</span></a></div></section>
        <section className="courses" id="courses"><div className="wrap"><div className="section-head"><div><p className="eyebrow">{t("MADE FOR YOUR MOMENT")}</p><h2>{t("Learning that")} <em>{t("fits you.")}</em></h2></div><p>{t("However you like to learn, there is always room to grow.")}</p></div><div className="topic-grid">{topics.map(topic => <article className="topic" key={topic.number}><span className="topic-number">{topic.number} /</span><span className="topic-symbol" aria-hidden="true">✳</span><h3>{t(topic.title)}</h3><p>{t(topic.description)}</p></article>)}</div><p className="availability">{t("Course details and pricing will be shared when available.")}</p></div></section>
        <section className="join wrap" id="registration"><p className="eyebrow">{t("YOUR NEXT CHAPTER STARTS HERE")}</p><h2>{t("Ready when")} <em>{t("you are.")}</em></h2><p>{t("Take the next step and register your interest.")}</p><a className="button button-dark" href="/registration">{t("Register")} <span aria-hidden="true">↗</span></a></section>
        <ExternalData t={t} />
        <Chatbot t={t} />
        <section className="help wrap" id="help" aria-labelledby="help-title">
          <p className="eyebrow">{t("HERE WHEN YOU NEED US")}</p>
          <h2 id="help-title">{t('Help &')} <em>{t("support.")}</em></h2>
          <p>{t("Emergency contact:")} <a href="tel:1001">1001</a></p>
          <p>{t("Emergency email:")} <a href="mailto:emergengy.llm@gmail.com">emergengy.llm@gmail.com</a></p>
        </section>
      </main>
      <footer id="contact"><div className="wrap footer-inner"><div><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true">✳</span> learning<span>space.</span></a><p>{t("A little space for a lot of possibility.")}</p></div><div><p className="footer-label">{t("CONTACT US")}</p><p>{t("Contact details will be available soon.")}</p><a className="footer-top" href="/dashboard">{t("Registration dashboard")} ↗</a></div><a className="footer-top" href="#home">{t("Back to top")} ↑</a></div><div className="wrap footer-bottom">{t("MADE FOR CURIOUS MINDS")} <span>{t("LEARN AT YOUR OWN PACE")}</span></div></footer>
    </>
  )
}

export default App
