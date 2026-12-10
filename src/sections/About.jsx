import { Reveal, SectionHead } from '../lib/ui.jsx'
import { ExplodedFigure } from '../components/Drawings.jsx'
import { about, capabilities, stack } from '../data.js'

export default function About() {
  return (
    <>
      <section className="section about" id="about" aria-labelledby="about-title">
        <div className="container">
          <SectionHead
            index="01"
            label="About"
            titleId="about-title"
            title={about.title}
            note="Design intent, captured in geometry and drawings."
          />

          <div className="about-grid">
            <Reveal className="about-figure">
              <div className="plate plate-tall">
                <span className="tick tl" />
                <span className="tick tr" />
                <span className="tick bl" />
                <span className="tick br" />
                <ExplodedFigure />
                <div className="plate-caption">
                  <span>BEARING CARTRIDGE</span>
                  <span>ITEMS 1–4</span>
                </div>
              </div>
            </Reveal>

            <div className="about-body">
              {about.body.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 90}>
                  {p}
                </Reveal>
              ))}

              <Reveal className="principles" delay={180}>
                <h3 className="mini-title">Operating principles</h3>
                <ul>
                  {about.principles.map((p, i) => (
                    <li key={p}>
                      <em>0{i + 1}</em>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="stack" delay={240}>
                <h3 className="mini-title">Toolkit</h3>
                <div className="chips">
                  {stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section capabilities" id="capabilities" aria-labelledby="capabilities-title">
        <div className="container">
          <SectionHead
            index="02"
            label="Capabilities"
            titleId="capabilities-title"
            title="What I actually do, end to end."
            note="Six disciplines that overlap on every serious hardware project."
          />
          <div className="cap-grid">
            {capabilities.map((c, i) => (
              <Reveal className="cap-card" key={c.id} delay={(i % 3) * 90}>
                <span className="cap-id">{c.id}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="cap-bar" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
