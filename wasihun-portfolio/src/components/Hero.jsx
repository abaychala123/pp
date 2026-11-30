import { useEffect, useState } from 'react'
import { ArrowDown, Download, Mail, Rocket, Code2, Database, Network } from 'lucide-react'
import { profile, asset } from '../data/portfolioData.js'

function useTyping(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0])
      return
    }
    let w = 0, c = 0, deleting = false, timer
    const tick = () => {
      const word = words[w]
      c += deleting ? -1 : 1
      setText(word.slice(0, c))
      let delay = deleting ? 35 : 75
      if (!deleting && c === word.length) { deleting = true; delay = 1400 }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350 }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [words])
  return text
}

export default function Hero() {
  const typed = useTyping(profile.roles)
  const [imgOk, setImgOk] = useState(true)
  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hello">Hello, I'm</p>
          <h1 className="hero-name">WASIHUN TEFERI</h1>
          <h2 className="hero-title">{profile.title}</h2>
          <p className="typing" aria-live="off">
            <span>{typed}</span><i className="caret" aria-hidden="true" />
          </p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            <a href="#projects" className="btn" onClick={go('projects')}><Rocket size={18} /> Explore My Work</a>
            <a href={asset(profile.resume)} className="btn btn-outline" download><Download size={18} /> Download My Resume</a>
            <a href="#contact" className="btn btn-ghost" onClick={go('contact')}><Mail size={18} /> Contact Me</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            {imgOk ? (
              <img src={asset(profile.image)} alt="Portrait of Wasihun Teferi" onError={() => setImgOk(false)} />
            ) : (
              <div className="photo-fallback">WT</div>
            )}
          </div>
          <span className="chip chip-1"><Code2 size={16} /> React</span>
          <span className="chip chip-2"><Database size={16} /> SQL</span>
          <span className="chip chip-3"><Network size={16} /> TCP/IP</span>
        </div>
      </div>
      <a href="#about" className="scroll-ind" onClick={go('about')} aria-label="Scroll to About section">
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
