import * as m from 'motion/react-m'
import { folioMotion } from './folioMotion'

export default function Testimonials({ entries, animate }) {
  if (!entries.length) return null

  return (
    <section className="shell section testimonials" id="testimonials" aria-labelledby="testimonials-title" tabIndex={-1}>
      <m.h2 id="testimonials-title" {...folioMotion(animate, { y: 32 })}>Testimonials</m.h2>
      <div className="testimonial-grid">
        {entries.map(({ quote, name, role }, index) => (
          <m.figure key={name + quote} {...folioMotion(animate, { y: 22 }, { delay: (index % 3) * .06, opacity: .8 })}>
            <blockquote>{quote}</blockquote>
            <figcaption>{name}{role && ' · ' + role}</figcaption>
          </m.figure>
        ))}
      </div>
    </section>
  )
}
