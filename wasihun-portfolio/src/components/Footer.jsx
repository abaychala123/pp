import { profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {profile.name}. Information Technology student, {profile.location}.</p>
      </div>
    </footer>
  )
}
