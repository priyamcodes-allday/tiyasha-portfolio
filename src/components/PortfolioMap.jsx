import * as m from 'motion/react-m'
import { folioMotion } from './folioMotion'

export default function PortfolioMap({ entries, label, animate }) {
  return (
    <section className="folio-page portfolio-map" id="portfolio-map" aria-labelledby="map-title" tabIndex={-1}>
      <m.div className="folio-circle" aria-hidden {...folioMotion(animate, { x: -92 }, { duration: .75 })} />
      <div className="shell map-layout">
        <p className="page-label eyebrow">{label}</p>
        <m.h2 id="map-title" {...folioMotion(animate, { x: -92 }, { duration: .75 })}>
          <span>Portfolio</span>{' '}<span>map</span>
        </m.h2>
        <nav aria-label="Portfolio map">
          <ol className="map-entries">
            {entries.map(({ target, label, thumbnail }, index) => (
              <m.li key={target} {...folioMotion(animate, { x: -42 }, { delay: Math.min(index, 3) * .065 })}>
                <a href={'#' + target}>
                  {thumbnail ? <img src={thumbnail} alt="" width="168" height="124" loading="lazy" decoding="async" />
                    : <span className="map-thumbnail" aria-hidden />}
                  <span className="map-caption">
                    <span className="map-index" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
                    <span>{label}</span>
                  </span>
                </a>
              </m.li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
