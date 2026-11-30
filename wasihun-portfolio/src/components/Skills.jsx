import { Globe, Code2, Server, Database, Network, Wrench } from 'lucide-react'
import { skills, levelLabels } from '../data/portfolioData.js'

const icons = { Globe, Code2, Server, Database, Network, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container reveal">
        <h2 className="section-title">Skills</h2>
        <p className="section-lead">Levels are shown honestly: I am still learning and growing in every area.</p>
        <div className="skills-grid">
          {skills.map((group) => {
            const Icon = icons[group.icon] || Code2
            return (
              <article key={group.category} className="card">
                <h3 className="card-head"><Icon size={20} /> {group.category}</h3>
                <ul className="skill-list">
                  {group.items.map((s) => (
                    <li key={s.name}>
                      <div className="skill-row">
                        <span>{s.name}</span>
                        <span className="muted small">{levelLabels[s.level]}</span>
                      </div>
                      <div className="bar" role="img" aria-label={`${s.name}: ${levelLabels[s.level]}`}>
                        <div className="bar-fill" style={{ width: `${s.level * 25}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
