import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const SCORE = 73
const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const CORRECTIONS = [
  {
    id: 1,
    title: 'Hip Alignment',
    severity: 'high',
    desc: 'Your hips are rotating outward during the movement. Keep them square and level throughout the entire range of motion to protect your lower back.',
  },
  {
    id: 2,
    title: 'Knee Tracking',
    severity: 'medium',
    desc: 'Your knees are caving inward at the bottom of the movement. Drive them out in line with your toes to maintain proper alignment and joint health.',
  },
  {
    id: 3,
    title: 'Core Bracing',
    severity: 'low',
    desc: 'Your core engagement looks slightly inconsistent. Take a deep breath and brace your abs before initiating the movement for better stability.',
  },
]

function getGradeLabel(score) {
  if (score >= 90) return 'Excellent Form'
  if (score >= 75) return 'Good Form'
  if (score >= 60) return 'Needs Work'
  return 'Poor Form'
}

export default function Results() {
  const navigate = useNavigate()
  const location = useLocation()
  const exercise = location.state?.exercise
  const imageUrl = location.state?.imageUrl
  const [animated, setAnimated] = useState(false)
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [])

  if (!exercise) {
    navigate('/')
    return null
  }

  const offset = animated
    ? CIRCUMFERENCE * (1 - SCORE / 100)
    : CIRCUMFERENCE

  return (
    <div className="page results-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/upload', { state: { exercise } })} aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="page-header-text">
          <div className="page-header-title">Form Analysis</div>
          <div className="page-header-sub">{exercise.emoji} {exercise.name}</div>
        </div>
      </div>

      <div className="score-section">
        <div className="score-ring-wrap">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle
              className="score-ring-bg"
              cx="80"
              cy="80"
              r={RADIUS}
            />
            <circle
              className="score-ring-fill"
              cx="80"
              cy="80"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="score-center">
            <span className="score-number">{SCORE}</span>
            <span className="score-denom">/ 100</span>
          </div>
        </div>

        <div className="score-grade">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="M22 4 12 14.01l-3-3" />
          </svg>
          {getGradeLabel(SCORE)}
        </div>

        <p className="score-exercise">Based on your uploaded photo</p>
      </div>

      {imageUrl && (
        <div style={{ borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: '24px', aspectRatio: '16/9' }}>
          <img src={imageUrl} alt="Analyzed workout" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
      )}

      <p className="corrections-label">3 Corrections Found</p>

      <div className="corrections-list">
        {CORRECTIONS.map(c => (
          <div key={c.id} className="correction-card">
            <div className="correction-number">{c.id}</div>
            <div className="correction-body">
              <span className={`correction-badge badge-${c.severity}`}>
                {c.severity} priority
              </span>
              <div className="correction-title">{c.title}</div>
              <div className="correction-desc">{c.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="results-actions">
        <button
          className="btn-primary"
          onClick={() => navigate('/upload', { state: { exercise } })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          Analyze Another Photo
        </button>
        <button className="btn-secondary" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    </div>
  )
}
