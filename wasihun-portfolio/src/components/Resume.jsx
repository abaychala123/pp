import { Download, FileText } from 'lucide-react'
import { profile, asset } from '../data/portfolioData.js'

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container reveal">
        <div className="card resume-card">
          <FileText size={34} />
          <div>
            <h2 className="section-title tight">Resume</h2>
            <p className="muted">A one-page summary of my education, skills and internship experience.</p>
          </div>
          <a className="btn" href={asset(profile.resume)} download="Wasihun-Teferi-Resume.pdf">
            <Download size={18} /> Download My Resume
          </a>
        </div>
      </div>
    </section>
  )
}
