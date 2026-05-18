import { useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Upload() {
  const navigate = useNavigate()
  const location = useLocation()
  const exercise = location.state?.exercise
  const [preview, setPreview] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef(null)

  if (!exercise) {
    navigate('/select')
    return null
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setPreview(url)
  }

  function onFileChange(e) {
    handleFile(e.target.files[0])
  }

  function onDrop(e) {
    e.preventDefault()
    setDragOver(false)
    handleFile(e.dataTransfer.files[0])
  }

  function removePreview() {
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  function analyze() {
    navigate('/results', { state: { exercise, imageUrl: preview } })
  }

  return (
    <div className="page upload-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/select', { state: { exercise } })} aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="page-header-text">
          <div className="page-header-title">{exercise.emoji} {exercise.name}</div>
          <div className="page-header-sub">Upload your photo</div>
        </div>
      </div>

      <p className="upload-tip">
        Take a photo from the side or front so the AI can assess your posture and alignment clearly.
      </p>

      {!preview ? (
        <div
          className={`upload-zone${dragOver ? ' drag-over' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={onFileChange}
            style={{ display: 'none' }}
          />
          <div className="upload-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <div className="upload-zone-title">Tap to upload photo</div>
          <div className="upload-zone-sub">or drag and drop here</div>
        </div>
      ) : (
        <div className="upload-preview">
          <img src={preview} alt="Your uploaded workout photo" />
          <button className="preview-remove" onClick={removePreview} aria-label="Remove photo">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className="upload-tips">
        <div className="upload-tip-item">
          <span className="tip-dot" />
          Full body visible in frame
        </div>
        <div className="upload-tip-item">
          <span className="tip-dot" />
          Good lighting, clear background
        </div>
        <div className="upload-tip-item">
          <span className="tip-dot" />
          Side or front angle works best
        </div>
      </div>

      <div className="cta-sticky">
        <button className="btn-primary" disabled={!preview} onClick={analyze}>
          {preview ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              Analyze My Form
            </>
          ) : 'Upload a Photo First'}
        </button>
      </div>
    </div>
  )
}
