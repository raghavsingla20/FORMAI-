import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EXERCISES = [
  { id: 'plank',    name: 'Plank',          emoji: '🧱', level: 'Beginner' },
  { id: 'squat',    name: 'Squat',          emoji: '🦵', level: 'Beginner' },
  { id: 'pushup',   name: 'Push-up',        emoji: '💪', level: 'Beginner' },
  { id: 'bench',    name: 'Bench Press',    emoji: '🏋️', level: 'Intermediate' },
  { id: 'deadlift', name: 'Deadlift',       emoji: '⚡', level: 'Advanced' },
  { id: 'shoulder', name: 'Shoulder Press', emoji: '🙌', level: 'Intermediate' },
]

export default function ExerciseSelector() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  return (
    <div className="page exercise-selector">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/')} aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="page-header-text">
          <div className="page-header-title">Select Exercise</div>
          <div className="page-header-sub">What are you training today?</div>
        </div>
      </div>

      <p className="section-label">Exercises</p>

      <div className="exercises-grid">
        {EXERCISES.map(ex => (
          <button
            key={ex.id}
            className={`exercise-card${selected?.id === ex.id ? ' selected' : ''}`}
            onClick={() => setSelected(ex)}
          >
            <span className="exercise-icon">{ex.emoji}</span>
            <div className="exercise-name">{ex.name}</div>
            <div className="exercise-level">{ex.level}</div>
            <span className="exercise-check" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 6l3 3 5-5" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      <div className="cta-sticky">
        <button
          className="btn-primary"
          disabled={!selected}
          onClick={() => navigate('/upload', { state: { exercise: selected } })}
        >
          {selected ? `Analyze My ${selected.name}` : 'Select an Exercise'}
          {selected && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
