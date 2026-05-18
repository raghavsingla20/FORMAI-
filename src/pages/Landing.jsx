import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="logo">
          Form<span>AI</span>
        </div>
        <div className="logo-badge">BETA</div>
      </nav>

      <div className="landing-hero">
        <div className="landing-eyebrow">
          <span className="eyebrow-dot" />
          AI-Powered Form Analysis
        </div>

        <h1 className="landing-headline">
          The PT You<br />
          <span className="accent">Never Had</span>
        </h1>

        <p className="landing-sub">
          Upload a photo of your workout. Get instant AI feedback on your form and prevent injuries before they happen.
        </p>

        <div className="landing-stats">
          <div className="stat-card">
            <div className="stat-value">6</div>
            <div className="stat-label">Exercises</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">3s</div>
            <div className="stat-label">Analysis</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">100</div>
            <div className="stat-label">Form Score</div>
          </div>
        </div>

        <div className="landing-cta">
          <button className="btn-primary" onClick={() => navigate(localStorage.getItem('formai_name') ? '/select' : '/welcome')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            Start Analysis
          </button>
        </div>

        <p className="landing-disclaimer">Free to use · No account required</p>
      </div>
    </div>
  )
}
