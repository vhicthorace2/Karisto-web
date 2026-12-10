import { Reveal, SectionHead } from '../lib/ui.jsx'
import { process, experience, education } from '../data.js'

export default function Method() {
  return (
    <>
      <section className="section process" id="process" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            index="04"
            label="Process"
            titleId="process-title"
            title="How a project runs with me."
            note="Five gates. Nothing moves forward until the previous gate closes."
          />

          <ol className="process-track">
            {process.map((step, i) => (
              <Reveal as="li" key={step.id} delay={i * 90}>
                <span className="step-dot">
                  <em>{step.id}</em>
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section experience" id="experience" aria-labelledby="experience-title">
        <div className="container">
          <SectionHead
            index="05"
            label="Experience"
            titleId="experience-title"
            title="Where the reps came from."
            note="Nine years across robotics, fluid power and contract product design."
          />

          <div className="exp-layout">
            <div className="exp-list">
              {experience.map((job, i) => (
                <Reveal as="article" className="exp-item" key={job.company} delay={i * 90}>
                  <span className="exp-period">{job.period}</span>
                  <div className="exp-main">
                    <h3>
                      {job.role}
                      <em>{job.company}</em>
                    </h3>
                    <p>{job.text}</p>
                    <div className="exp-tags">
                      {job.tags.map((t) => (
                        <span className="chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="edu" delay={140}>
              <span className="tick tl" />
              <span className="tick tr" />
              <span className="tick bl" />
              <span className="tick br" />
              <h3 className="mini-title">Education &amp; credentials</h3>
              <p className="edu-degree">{education.degree}</p>
              <p className="edu-school">{education.school}</p>
              <ul>
                {education.extras.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <div className="edu-block">
                <span className="mini-title">Availability</span>
                <p>Contract, fractional or full-time · remote or on-site for design reviews and FAT.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
