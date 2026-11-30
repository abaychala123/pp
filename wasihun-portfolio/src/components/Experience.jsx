import { Briefcase } from 'lucide-react'
import { experience } from '../data/portfolioData.js'

export default function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="container reveal">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experience.map((e, i) => (
            <article key={i} className="card timeline-item">
              <div className="edu-icon"><Briefcase size={24} /></div>
              <div>
                <h3>{e.position}</h3>
                <p className="muted">{e.company} · {e.dates}</p>
                <p>{e.description}</p>
                <ul className="check-list">
                  {e.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
