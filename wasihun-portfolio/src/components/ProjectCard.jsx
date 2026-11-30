import { useState } from 'react'
import { asset } from '../data/portfolioData.js'

export default function ProjectCard({ project, onOpen }) {
  const [imgOk, setImgOk] = useState(true)
  const status = project.status.toLowerCase().replace(' ', '-')
  return (
    <article className="card project-card">
      <div className="project-img">
        {imgOk ? (
          <img src={asset(project.image)} alt={`${project.title} preview`} loading="lazy" onError={() => setImgOk(false)} />
        ) : (
          <div className="img-fallback">{project.title}</div>
        )}
        <span className={`status status-${status}`}>{project.status}</span>
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="muted">{project.summary}</p>
        <ul className="tags small-tags">
          {project.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <button className="btn btn-outline btn-small" onClick={() => onOpen(project)}>View details</button>
      </div>
    </article>
  )
}
