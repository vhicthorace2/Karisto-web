import { Reveal, Counter } from '../lib/ui.jsx'
import { HeroDrawing } from '../components/Drawings.jsx'
import { profile, tools } from '../data.js'

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-grid container">
          <div className="hero-copy">
            <Reveal className="eyebrow hero-eyebrow">
              <span className="eyebrow-idx">00</span>
              <span className="eyebrow-rule" />
              <span>{profile.kicker}</span>
            </Reveal>

            <Reveal as="h1" className="hero-title" delay={80}>
              {profile.headline}
              <br />
              <span className="accent">{profile.headlineAccent}</span>
            </Reveal>

            <Reveal as="p" className="hero-intro" delay={160}>
              {profile.intro}
            </Reveal>

            <Reveal className="hero-actions" delay={240}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View selected work
              </button>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </Reveal>

            <Reveal className="hero-meta" delay={320}>
              <span className="hero-loc">{profile.location}</span>
              <span className="hero-avail">
                <span className="pulse" />
                {profile.available}
              </span>
            </Reveal>
          </div>

          <Reveal className="hero-figure" delay={200}>
            <div className="plate">
              <span className="tick tl" />
              <span className="tick tr" />
              <span className="tick bl" />
              <span className="tick br" />
              <HeroDrawing />
              <div className="plate-caption">
                <span>DWG-0001 · HOUSING ASSY</span>
                <span>REV C</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="hero-stats container">
          {profile.stats.map((s, i) => (
            <Reveal className="stat" key={s.label} delay={i * 90}>
              <strong>
                <Counter value={s.value} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>

        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div className="marquee-group" key={k}>
              {tools.map((t) => (
                <span key={t}>
                  {t}
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
