import { about } from '../data/portfolioData.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container reveal">
        <h2 className="section-title">About me</h2>
        <div className="about-grid">
          <div className="about-text">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <ul className="tags" aria-label="Interests">
              {about.interests.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="about-cards">
            {about.cards.map((c) => (
              <article key={c.title} className="card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
