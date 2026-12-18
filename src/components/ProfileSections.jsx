import * as m from 'motion/react-m'
import { folioMotion } from './folioMotion'

export default function ProfessionalProfile({ about, experience, education, expertise, tools, certifications, label, animate }) {
  return (
    <section className="folio-page professional" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <m.div className="folio-circle" aria-hidden {...folioMotion(animate, { y: 64 })} />
      <div className="shell professional-layout">
        <p className="page-label eyebrow">{label}</p>
        <m.h2 id="about-title" {...folioMotion(animate, { y: 60 })}>Know me professionally</m.h2>
        <m.div className="professional-columns" {...folioMotion(animate, { y: 48 }, { delay: .09 })}>
          <div>
            {about.intro && <div className="professional-group"><h3>Professional background</h3><p>{about.intro}</p></div>}
            {experience.length > 0 && (
              <div className="professional-group" id="experience" tabIndex={-1}>
                <h3>Work experience</h3>
                {experience.map((entry) => (
                  <article className="career-entry" key={entry.id}>
                    <header><h4>{entry.designation}</h4>{entry.duration && <span>{entry.duration}</span>}</header>
                    <p>{entry.organization}</p>
                    {entry.description && <p>{entry.description}</p>}
                    {entry.responsibilities?.length > 0 && <ul>{entry.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>}
                    {entry.contributions?.length > 0 && <ul>{entry.contributions.map((item) => <li key={item}>{item}</li>)}</ul>}
                    {entry.image?.src && <img src={entry.image.src} alt={entry.image.alt ?? ''}
                      width={entry.image.width} height={entry.image.height} loading="lazy" />}
                  </article>
                ))}
              </div>
            )}
            {education.length > 0 && <div className="professional-group"><h3>Education</h3><ul>{education.map((item) => <li key={item}>{item}</li>)}</ul></div>}
          </div>
          <div>
            {expertise.length > 0 && (
              <div className="professional-group" id="expertise" tabIndex={-1}>
                <h3>Professional capabilities</h3>
                <ul>{expertise.map(({ id, category, skills }) => <li key={id}>
                  {category}{skills?.length > 0 && <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>}
                </li>)}</ul>
              </div>
            )}
            {tools.length > 0 && <div className="professional-group" id="tools" tabIndex={-1}>
              <h3>Tools &amp; platforms</h3><ul>{tools.map(({ id, name }) => <li key={id}>{name}</li>)}</ul>
            </div>}
            {certifications.length > 0 && <div className="professional-group"><h3>Certifications</h3><ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul></div>}
            {about.philosophy && <div className="professional-group"><h3>Marketing approach</h3><p>{about.philosophy}</p></div>}
            {about.interests && <div className="professional-group"><h3>Professional interests</h3><p>{about.interests}</p></div>}
          </div>
        </m.div>
      </div>
    </section>
  )
}
