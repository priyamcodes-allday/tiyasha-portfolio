import { ArrowUpRight, Image } from 'lucide-react'
import * as m from 'motion/react-m'
import { publicHref } from '../publicHref'
import { folioMotion } from './folioMotion'

function ProjectImage({ project }) {
  const image = project.cover?.src ? project.cover : { src: project.placeholderCover }
  return (
    <figure className="project-figure">
      {image.src ? <img src={image.src} alt={image.alt ?? ''} loading="lazy" decoding="async" />
        : <span className="project-empty"><Image strokeWidth={1.2} aria-hidden /></span>}
      {!project.cover?.src && <figcaption className="eyebrow">Project image placeholder</figcaption>}
    </figure>
  )
}

function MediaGallery({ images = [] }) {
  return images.filter(({ src }) => src).map(({ src, alt, caption }) => (
    <figure key={src}>
      <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  ))
}

export default function SelectedWork({ projects, animate }) {
  return (
    <section className="section work" id="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell">
        <m.h2 id="work-title" {...folioMotion(animate, { y: 32 })}>Selected work</m.h2>
        <div className="work-list">
          {projects.map((project) => (
            <article className={project.layout === 'gallery' ? 'work-spread work-spread-reverse' : 'work-spread'}
              key={project.id} id={'work-' + project.id} tabIndex={-1}>
              <m.div className="work-copy" {...folioMotion(animate, { y: 22 }, { delay: .08, opacity: .8 })}>
                <p className="eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.organization}</p>
                <p>{project.overview}</p>
                <a className="text-link" href={'#case-' + project.id}>
                  View case study <span className="sr-only">for {project.title}</span>
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              </m.div>
              <m.div className="work-media" {...folioMotion(animate, { y: 36, scale: .97 }, { duration: .78 })}>
                <ProjectImage project={project} />
                {project.layout === 'gallery' && project.images?.some(({ src }) => src) && (
                  <div className="work-thumbnails"><MediaGallery images={project.images} /></div>
                )}
              </m.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CaseStudies({ projects, animate }) {
  return (
    <section className="section case-studies" id="case-studies" aria-labelledby="case-title" tabIndex={-1}>
      <div className="shell">
        <m.h2 id="case-title" {...folioMotion(animate, { y: 32 })}>Case studies</m.h2>
        {projects.map((project) => (
          <article className={project.layout === 'gallery' ? 'case-layout case-layout-gallery' : 'case-layout'}
            key={project.id} id={'case-' + project.id} aria-labelledby={'title-' + project.id} tabIndex={-1}>
            <m.header className="case-heading" {...folioMotion(animate, { y: 20 })}>
              <p className="eyebrow">{project.organization}</p>
              <h3 id={'title-' + project.id}>{project.title}</h3>
            </m.header>
            <m.div className="case-media" {...folioMotion(animate, { y: 30, scale: .98 }, { duration: .75 })}>
              <ProjectImage project={project} />
              {project.images?.some(({ src }) => src) && (
                <div className="case-gallery"><MediaGallery images={project.images} /></div>
              )}
            </m.div>
            <m.div className="case-content" {...folioMotion(animate, { y: 24 }, { delay: .1, opacity: .8 })}>
              {project.objective && <div className="case-objective"><h4>Objective</h4><p>{project.objective}</p></div>}
              <dl>
                {[
                  ['Overview', project.overview], ['Contribution', project.contribution],
                  ['Execution', project.execution], ['Results', project.results],
                ].filter(([, value]) => value).map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              {project.links?.map(({ label, href }) => {
                const url = publicHref(href)
                return url && label ? (
                  <a className="text-link" key={url} href={url}>{label} <ArrowUpRight size={15} aria-hidden /></a>
                ) : null
              })}
            </m.div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function CreativeWork({ projects, animate }) {
  return (
    <section className="section creative" id="creative" aria-labelledby="creative-title" tabIndex={-1}>
      <div className="shell">
        <m.h2 id="creative-title" {...folioMotion(animate, { y: 32 })}>Creative <em>work</em></m.h2>
        {projects.map(({ id, title, description, assets }) => (
          <article className="creative-entry" key={id}>
            <m.header {...folioMotion(animate, { y: 18 })}><h3>{title}</h3>{description && <p>{description}</p>}</m.header>
            <m.div className="creative-gallery" {...folioMotion(animate, { y: 26, scale: .98 }, { delay: .06 })}>
              {assets?.some(({ src }) => src) ? <MediaGallery images={assets} /> : (
                <figure className="creative-placeholder">
                  <Image size={25} strokeWidth={1.2} aria-hidden />
                  <figcaption className="eyebrow">Additional work imagery pending</figcaption>
                </figure>
              )}
            </m.div>
          </article>
        ))}
      </div>
    </section>
  )
}
