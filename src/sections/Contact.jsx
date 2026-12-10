import { useState } from 'react'
import { Reveal, SectionHead } from '../lib/ui.jsx'
import { Logo } from '../components/Nav.jsx'
import { profile, links } from '../data.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <>
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <div className="container">
          <div className="contact-panel">
            <span className="tick tl" />
            <span className="tick tr" />
            <span className="tick bl" />
            <span className="tick br" />

            <div className="contact-copy">
              <SectionHead
                index="06"
                label="Contact"
                titleId="contact-title"
                title="Got a mechanism that has to work?"
                note="Send the requirements, the constraint you can't move, and your timeline. I'll come back with a plan."
              />

              <Reveal className="contact-actions" delay={140}>
                <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                  Start a project
                </a>
                <button type="button" className="btn btn-ghost btn-lg" onClick={copy}>
                  {copied ? 'Copied to clipboard' : profile.email}
                </button>
              </Reveal>

              <Reveal className="contact-links" delay={200}>
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                ))}
                <span>{profile.location}</span>
              </Reveal>
            </div>

            <Reveal className="contact-spec" delay={180}>
              <h3 className="mini-title">Engagement spec</h3>
              <dl>
                <div>
                  <dt>Response time</dt>
                  <dd>Under 24 h</dd>
                </div>
                <div>
                  <dt>Typical start</dt>
                  <dd>1–2 weeks</dd>
                </div>
                <div>
                  <dt>Deliverables</dt>
                  <dd>CAD · Drawings · BOM</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>SolidWorks · NX · ANSYS</dd>
                </div>
                <div>
                  <dt>NDA</dt>
                  <dd>Signed on request</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="title-block">
            <div className="tb-brand">
              <Logo />
              <span>
                <strong>{profile.name}</strong>
                <small>{profile.role} · Portfolio</small>
              </span>
            </div>
            <div className="tb-cell">
              <span>Drawn by</span>
              <strong>{profile.shortName}</strong>
            </div>
            <div className="tb-cell">
              <span>Scale</span>
              <strong>1:1</strong>
            </div>
            <div className="tb-cell">
              <span>Revision</span>
              <strong>C</strong>
            </div>
            <div className="tb-cell">
              <span>Sheet</span>
              <strong>01 / 01</strong>
            </div>
            <div className="tb-cell">
              <span>Date</span>
              <strong>{new Date().getFullYear()}</strong>
            </div>
          </div>

          <div className="footer-foot">
            <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
            <span className="footer-note">Models built in SolidWorks · Rendered natively</span>
          </div>
        </div>
      </footer>
    </>
  )
}
