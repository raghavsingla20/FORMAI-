import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const PLACEHOLDER_CORRECTIONS = [
  {
    title: 'Hip Alignment',
    severity: 'high',
    desc: 'Your hips are rotating outward during the movement. Keep them square and level throughout the full range of motion to protect your lower back.',
  },
  {
    title: 'Knee Tracking',
    severity: 'medium',
    desc: 'Your knees are caving inward at the bottom. Drive them out in line with your toes to maintain proper alignment and joint health.',
  },
  {
    title: 'Core Bracing',
    severity: 'low',
    desc: 'Core engagement looks slightly inconsistent. Take a deep breath and brace before initiating the movement for better stability.',
  },
]

function gradeLabel(score) {
  if (score >= 90) return 'Excellent Form'
  if (score >= 75) return 'Good Form'
  if (score >= 60) return 'Needs Work'
  return 'Poor Form'
}

// Convert live camera corrections ({ text, severity }) to display format
function normalizeCorrections(raw) {
  if (!raw?.length) return PLACEHOLDER_CORRECTIONS
  return raw.map(c => ({
    title: c.text,
    severity: c.severity === 'good' ? 'low' : c.severity,
    desc: c.severity === 'good'
      ? 'Keep it up — your form looks solid on this point.'
      : 'Focus on this cue on your next rep for better form and injury prevention.',
  }))
}

export default function Results() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const exercise       = location.state?.exercise
  const liveScore      = location.state?.score
  const liveCorrRaw    = location.state?.corrections
  const isLive         = location.state?.live === true
  const geminiAnalysis = location.state?.geminiAnalysis ?? null

  const score       = liveScore ?? 73
  const corrections = isLive ? normalizeCorrections(liveCorrRaw) : PLACEHOLDER_CORRECTIONS

  const [animated, setAnimated] = useState(false)
  const ran = useRef(false)

  useEffect(() => {
    if (!exercise) { navigate('/'); return }
    if (ran.current) return
    ran.current = true
    const t = setTimeout(() => setAnimated(true), 80)
    return () => clearTimeout(t)
  }, [])

  if (!exercise) return null

  const offset = animated ? CIRCUMFERENCE * (1 - score / 100) : CIRCUMFERENCE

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
        {isLive && (
          <div className="live-badge">LIVE</div>
        )}
      </div>

      <div className="score-section">
        <div className="score-ring-wrap">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle className="score-ring-bg"   cx="80" cy="80" r={RADIUS} />
            <circle
              className="score-ring-fill"
              cx="80" cy="80" r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="score-center">
            <span className="score-number">{score}</span>
            <span className="score-denom">/ 100</span>
          </div>
        </div>

        <div className="score-grade">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>
          </svg>
          {gradeLabel(score)}
        </div>
        <p className="score-exercise">{isLive ? 'Based on live camera analysis' : 'Based on your uploaded photo'}</p>
      </div>

      {geminiAnalysis ? (
        <>
          <p className="corrections-label">AI Coach Feedback</p>
          <div className="gemini-card">
            <p className="gemini-text">{geminiAnalysis}</p>
          </div>
        </>
      ) : (
        <>
          <p className="corrections-label">{corrections.length} Correction{corrections.length !== 1 ? 's' : ''} Found</p>
          <div className="corrections-list">
            {corrections.map((c, i) => (
              <div key={i} className="correction-card">
                <div className="correction-number">{i + 1}</div>
                <div className="correction-body">
                  <span className={`correction-badge badge-${c.severity}`}>
                    {c.severity === 'good' ? 'looking good' : `${c.severity} priority`}
                  </span>
                  <div className="correction-title">{c.title}</div>
                  <div className="correction-desc">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="results-actions">
        <button className="btn-primary" onClick={() => navigate('/upload', { state: { exercise } })}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
          </svg>
          Analyze Again
        </button>
        <button className="btn-secondary" onClick={() => navigate('/')}>Back to Home</button>
      </div>
    </div>
  )
}
