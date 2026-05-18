import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Onboarding() {
  const navigate = useNavigate()
  const [name, setName] = useState('')

  function submit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    localStorage.setItem('formai_name', trimmed)
    navigate('/select')
  }

  return (
    <div className="onboarding">
      <div className="onboarding-hero">
        <div className="onboarding-icon">🏋️</div>

        <h1 className="onboarding-headline">
          Your personal<br />
          <span className="accent">AI coach</span>
        </h1>

        <p className="onboarding-sub">
          Real-time form analysis with spoken cues, just like having a coach in the room.
        </p>

        <form onSubmit={submit}>
          <div className="name-field">
            <label className="name-label" htmlFor="name-input">What should we call you?</label>
            <input
              id="name-input"
              className="name-input"
              type="text"
              placeholder="Your first name"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
              autoComplete="given-name"
              maxLength={30}
            />
          </div>

          <button className="btn-primary" type="submit" disabled={!name.trim()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            Let's Go
          </button>
        </form>

        <p className="onboarding-disclaimer">Stored locally · Never shared</p>
      </div>
    </div>
  )
}
