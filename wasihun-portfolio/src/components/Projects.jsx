import { useEffect, useState } from 'react'
import { X, Github, ExternalLink } from 'lucide-react'
import { projects, projectFilters } from '../data/portfolioData.js'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const list = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [selected])

  return (
    <section id="projects" className="section">
      <div className="container reveal">
        <h2 className="section-title">Projects</h2>
        <p className="section-lead">Each project is labeled honestly as Completed, In Progress, or Concept.</p>

        <div className="filters" role="tablist" aria-label="Project filters">
          {projectFilters.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f}
              className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="muted empty">No projects in this category yet.</p>
        ) : (
          <div className="project-grid">
            {list.map((p) => <ProjectCard key={p.id} project={p} onOpen={setSelected} />)}
          </div>
        )}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X size={22} /></button>
            <h3 id="modal-title">{selected.title}</h3>
            <p><span className={`status status-inline status-${selected.status.toLowerCase().replace(' ', '-')}`}>{selected.status}</span></p>

            <h4>Overview</h4><p className="muted">{selected.summary}</p>
            <h4>Problem</h4><p className="muted">{selected.problem}</p>
            <h4>Proposed solution</h4><p className="muted">{selected.solution}</p>
            <h4>Key features</h4>
            <ul className="check-list">{selected.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <h4>Technology stack</h4>
            <ul className="tags small-tags">{selected.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            <h4>My contribution</h4><p className="muted">{selected.contribution}</p>

            {(selected.github || selected.demo) && (
              <div className="btn-row">
                {selected.github && <a className="btn btn-small" href={selected.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
                {selected.demo && <a className="btn btn-outline btn-small" href={selected.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live demo</a>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
