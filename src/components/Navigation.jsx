import { ArrowUp, ArrowUpRight } from 'lucide-react'
import * as m from 'motion/react-m'
import { publicHref } from '../publicHref'
import { folioMotion } from './folioMotion'

export function SocialLinks({ socials, showPending = false }) {
  const links = socials.map(({ label, href }) => ({ label, href: publicHref(href) }))
    .filter(({ href }) => href || showPending)
  if (!links.length) return null

  return (
    <ul className="social-links" aria-label="Social links">
      {links.map(({ label, href }) => (
        <li key={label}>
          {href ? <a href={href}>{label}<ArrowUpRight size={15} aria-hidden /></a>
            : <span>{label} <small>Link pending</small></span>}
        </li>
      ))}
    </ul>
  )
}

export function Footer({ name, items, socials, animate }) {
  return (
    <footer className="shell footer">
      <m.div className="footer-main" {...folioMotion(animate, { y: 12 }, { duration: .45, opacity: .85 })}>
        <a className="wordmark" href="#landing">{name}</a>
        <nav aria-label="Footer navigation">
          {items.map(({ id, label }) => <a href={'#' + id} key={id}>{label}</a>)}
        </nav>
        <SocialLinks socials={socials} />
      </m.div>
      <m.div className="footer-end" {...folioMotion(animate, {}, { duration: .45, delay: .05, opacity: .85 })}>
        <small>© {new Date().getFullYear()} {name}</small>
        <a href="#landing">Back to intro <ArrowUp size={16} aria-hidden /></a>
      </m.div>
    </footer>
  )
}
