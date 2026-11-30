import { useState } from 'react'
import { Mail, Github, Linkedin, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { contact } from '../data/portfolioData.js'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error | unconfigured

  const configured = contact.formspreeEndpoint && !contact.formspreeEndpoint.includes('YOUR_FORMSPREE_ENDPOINT')
  const change = (k) => (e) => {
    setValues({ ...values, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (!configured) { setStatus('unconfigured'); return }
    setStatus('loading')
    try {
      const res = await fetch(contact.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const links = [
    contact.email && { label: 'Email', icon: Mail, href: `mailto:${contact.email}` },
    contact.github && { label: 'GitHub', icon: Github, href: contact.github },
    contact.linkedin && { label: 'LinkedIn', icon: Linkedin, href: contact.linkedin },
    contact.telegram && { label: 'Telegram', icon: Send, href: contact.telegram },
  ].filter(Boolean)

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      {k === 'message' ? (
        <textarea id="f-message" rows={5} value={values[k]} onChange={change(k)} aria-invalid={Boolean(errors[k])} />
      ) : (
        <input id={`f-${k}`} value={values[k]} onChange={change(k)} aria-invalid={Boolean(errors[k])} {...props} />
      )}
      {errors[k] && <span className="error-text">{errors[k]}</span>}
    </div>
  )

  return (
    <section id="contact" className="section alt">
      <div className="container reveal">
        <h2 className="section-title">Contact</h2>
        <p className="section-lead">Have a question, an opportunity or an idea? Send me a message.</p>
        <div className="contact-grid">
          <form className="card form" onSubmit={submit} noValidate>
            {field('name', 'Name', { type: 'text', autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('subject', 'Subject', { type: 'text' })}
            {field('message', 'Message')}
            <button className="btn" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? <><Loader2 size={18} className="spin" /> Sending…</> : <><Send size={18} /> Send message</>}
            </button>

            <div aria-live="polite">
              {status === 'success' && <p className="notice ok"><CheckCircle2 size={18} /> Message sent. Thank you, I will reply soon.</p>}
              {status === 'error' && <p className="notice bad"><AlertCircle size={18} /> Message could not be sent. Check your connection and try again.</p>}
              {status === 'unconfigured' && (
                <p className="notice bad"><AlertCircle size={18} /> The form is not connected yet. Create a free form at formspree.io, then paste its endpoint into <code>contact.formspreeEndpoint</code> in <code>src/data/portfolioData.js</code>.</p>
              )}
            </div>
          </form>

          <div className="card contact-side">
            <h3>Other ways to reach me</h3>
            {links.length ? (
              <ul className="contact-links">
                {links.map(({ label, icon: Icon, href }) => (
                  <li key={label}><a href={href} target="_blank" rel="noopener noreferrer"><Icon size={18} /> {label}</a></li>
                ))}
              </ul>
            ) : (
              <p className="muted">Email, GitHub, LinkedIn and Telegram links will appear here once added in <code>portfolioData.js</code>.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
