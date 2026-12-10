import Nav from './components/Nav.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Work from './sections/Work.jsx'
import Method from './sections/Method.jsx'

import Contact from './sections/Contact.jsx'
import './App.css'

function App() {
  return (
    <div className="sheet">
      <div className="sheet-frame" aria-hidden="true">
        <span className="corner c-tl" />
        <span className="corner c-tr" />
        <span className="corner c-bl" />
        <span className="corner c-br" />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Method />
        <Contact />
      </main>
    </div>
  )
}

export default App
