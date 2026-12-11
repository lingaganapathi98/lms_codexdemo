import type { Language } from './translations'
import { useEffect, useState } from 'react'
import './course-slider.css'

const slides = [
  { name: 'MEAN stack', detail: 'Explore full-stack development with MongoDB, Express, Angular and Node.js.', price: 100, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80' },
  { name: 'MERN stack', detail: 'Discover how MongoDB, Express, React and Node.js work together.', price: 100, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Full stack', detail: 'Build skills across web interfaces, APIs and data storage.', price: 120, image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Angular', detail: 'Learn the foundations of building structured web applications with Angular.', price: 80, image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80' },
]

const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)

export default function CourseSlider({ t, language }: { t: (text: string) => string; language: Language }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReducedMotion(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])

  useEffect(() => {
    if (paused || interacting || reducedMotion) return
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % slides.length), 5000)
    return () => window.clearTimeout(timer)
  }, [index, paused, interacting, reducedMotion])

  const move = (direction: number) => setIndex(current => (current + direction + slides.length) % slides.length)
  const slide = slides[index]
  return (
    <section className="course-slider" aria-label={t("Featured courses")} aria-roledescription={t("carousel")} onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false) }}>
      <div className="wrap slider-inner">
        <div className="slide-copy" role="group" aria-roledescription={t("slide")} aria-label={language === 'ta' ? `${slides.length} இல் ${index + 1}` : language === 'de' ? `${index + 1} von ${slides.length}` : language === 'ru' ? `${index + 1} из ${slides.length}` : `${index + 1} of ${slides.length}`}>
          <p className="eyebrow">{t("FEATURED LEARNING · WINTER OFFER")}</p>
          <h2>{slide.name}</h2>
          <p>{t(slide.detail)}</p>
          <p className="slide-price"><span>{t("Example price:")} <s>{money(slide.price)}</s></span> <strong>{money(slide.price * 0.9)}</strong> <span className="offer-badge">{t("10% off")}</span></p>
          <p className="price-note">{t("Illustrative prices and offer; pending approval.")}</p>
          <a className="slider-link" href="#courses">{t("Explore learning")} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="slider-picture"><img src={slide.image} alt="" /></div>
        <div className="slider-controls" aria-label={t("Course slider controls")}>
          <button type="button" onClick={() => move(-1)} aria-label={t("Previous course")}>←</button>
          <span>{index + 1} / {slides.length}</span>
          <button type="button" onClick={() => move(1)} aria-label={t("Next course")}>→</button>
          {!reducedMotion && <button type="button" className="slider-pause" onClick={() => setPaused(value => !value)}>{t(paused ? 'Play' : 'Pause')}</button>}
        </div>
      </div>
    </section>
  )
}
