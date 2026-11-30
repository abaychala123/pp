import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData.js'

export default function Education() {
  return (
    <section id="education" className="section alt">
      <div className="container reveal">
        <h2 className="section-title">Education</h2>
        <article className="card edu-card">
          <div className="edu-icon"><GraduationCap size={28} /></div>
          <div>
            <h3>{education.degree}</h3>
            <p className="muted">{education.institution} · {education.status} · {education.dates}</p>
            <p className="sub">Relevant academic areas</p>
            <ul className="tags">
              {education.areas.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}
