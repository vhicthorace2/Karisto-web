import { useEffect, useRef } from 'react'

const reduced =
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Scroll/resize driven visibility registry: deterministic even when the user
   jumps or flings past sections (IntersectionObserver can miss those). */
const watchers = new Set()
let listening = false
let scheduled = false

function flush() {
  scheduled = false
  const limit = window.innerHeight * 0.92
  watchers.forEach((w) => {
    const rect = w.el.getBoundingClientRect()
    if (rect.top < limit) {
      watchers.delete(w)
      w.run()
    }
  })
  if (!watchers.size) stop()
}

function schedule() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(flush)
}

function start() {
  if (listening) return
  listening = true
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
}

function stop() {
  if (!listening) return
  listening = false
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
}

function watch(el, run) {
  const w = { el, run }
  watchers.add(w)
  start()
  schedule()
  return () => {
    watchers.delete(w)
    if (!watchers.size) stop()
  }
}

export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.classList.add('is-in')
      return
    }
    return watch(el, () => el.classList.add('is-in'))
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const set = (n) => {
      el.textContent = `${n}${suffix}`
    }
    if (reduced) {
      set(value)
      return
    }
    return watch(el, () => {
      const from = performance.now()
      const dur = 1100
      const tick = (t) => {
        const p = Math.min(1, (t - from) / dur)
        set(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
  }, [value, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export function SectionHead({ index, label, title, note, titleId }) {
  return (
    <div className="section-head">
      <Reveal className="eyebrow">
        <span className="eyebrow-idx">{index}</span>
        <span className="eyebrow-rule" />
        <span>{label}</span>
      </Reveal>
      <Reveal as="h2" id={titleId} className="section-title" delay={60}>
        {title}
      </Reveal>
      {note ? (
        <Reveal as="p" className="section-note" delay={120}>
          {note}
        </Reveal>
      ) : null}
    </div>
  )
}
