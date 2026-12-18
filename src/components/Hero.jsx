import * as m from 'motion/react-m'
import Portrait from './Portrait'
import { folioMotion } from './folioMotion'

export default function Hero({ profile, hasMap, animate }) {
  return (
    <section className="folio-page introduction" aria-labelledby="hero-title">
      <div className="shell intro-layout">
        <p className="page-label eyebrow">{profile.label}</p>
        <m.div className="intro-copy" {...folioMotion(animate, { x: 76 }, { duration: .8 })}>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="designation">{profile.designation}</p>
            <p className="intro-text">{profile.intro}</p>
            <nav className="folio-links" aria-label="Portfolio shortcuts">
              <a href="#about">Professional profile</a>
              {hasMap && <a href="#portfolio-map">Portfolio map</a>}
              <a href="#contact">Contact</a>
            </nav>
        </m.div>
        <m.div className="intro-portrait" {...folioMotion(animate, { x: 86 }, { delay: .07, duration: .82 })}>
          <Portrait className="identity-photo" image={profile.portrait} eager />
        </m.div>
      </div>
    </section>
  )
}
