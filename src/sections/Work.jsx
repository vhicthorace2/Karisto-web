import { Reveal, SectionHead } from '../lib/ui.jsx'
import {
  ArtArm,
  ArtImpeller,
  ArtDrone,
  ArtManifold,
  ArtEnclosure,
  ArtGearbox,
} from '../components/Drawings.jsx'
import { projects } from '../data.js'

const artMap = {
  arm: ArtArm,
  impeller: ArtImpeller,
  drone: ArtDrone,
  manifold: ArtManifold,
  enclosure: ArtEnclosure,
  gearbox: ArtGearbox,
}

function ProjectCard({ project, delay = 0 }) {
  const Art = artMap[project.art]
  return (
    <Reveal as="article" className="project" delay={delay}>
      <div className="project-art">
        <span className="tick tl" />
        <span className="tick tr" />
        <span className="tick bl" />
        <span className="tick br" />
        <Art />
        <span className="project-id">{project.id}</span>
      </div>

      <div className="project-head">
        <h3>{project.title}</h3>
        <span className="project-year">{project.year}</span>
      </div>

      <span className="project-disc">{project.discipline}</span>
      <p className="project-text">{project.text}</p>

      <dl className="project-metrics">
        {project.metrics.map((m) => (
          <div key={m.k}>
            <dt>{m.k}</dt>
            <dd>{m.v}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          index="03"
          label="Selected work"
          titleId="work-title"
          title="Parts that made it to the floor."
          note="Six projects pulled from robotics, fluid power, aerospace and EV programmes."
        />

        <div className="work-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={(i % 3) * 100} />
          ))}
        </div>

        <Reveal className="work-foot" delay={120}>
          <p>
            Full case studies, drawings and CAD samples available on request — including
            tolerance analyses and release packs.
          </p>
          <a className="link-arrow" href="#contact">
            Request the full portfolio
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
