import { useState } from 'react'
import { Award, ExternalLink } from 'lucide-react'
import { certificates, asset } from '../data/portfolioData.js'

function CertCard({ c }) {
  const [imgOk, setImgOk] = useState(Boolean(c.image))
  return (
    <article className="card cert-card">
      <div className="cert-img">
        {imgOk ? (
          <img src={asset(c.image)} alt={`${c.title} certificate`} loading="lazy" onError={() => setImgOk(false)} />
        ) : (
          <div className="img-fallback"><Award size={36} /></div>
        )}
      </div>
      <h3>{c.title}</h3>
      <p className="muted">{c.issuer} · {c.date}</p>
      {c.link && (
        <a className="btn btn-outline btn-small" href={c.link} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} /> Verify
        </a>
      )}
    </article>
  )
}

export default function Certificates() {
  return (
    <section id="certificates" className="section alt">
      <div className="container reveal">
        <h2 className="section-title">Certificates</h2>
        <div className="cert-grid">
          {certificates.map((c, i) => <CertCard key={i} c={c} />)}
        </div>
      </div>
    </section>
  )
}
