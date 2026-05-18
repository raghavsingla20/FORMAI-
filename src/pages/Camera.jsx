import { useEffect, useRef, useState, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

// ─── MediaPipe landmark indices ──────────────────────────────────────────────

const L = {
  NOSE: 0, L_EAR: 7, R_EAR: 8,
  L_SHOULDER: 11, R_SHOULDER: 12,
  L_ELBOW: 13, R_ELBOW: 14,
  L_WRIST: 15, R_WRIST: 16,
  L_HIP: 23, R_HIP: 24,
  L_KNEE: 25, R_KNEE: 26,
  L_ANKLE: 27, R_ANKLE: 28,
  L_HEEL: 29, R_HEEL: 30,
  L_FOOT: 31, R_FOOT: 32,
}

const CONNECTIONS = [
  [L.L_EAR, L.L_SHOULDER], [L.R_EAR, L.R_SHOULDER],
  [L.L_SHOULDER, L.R_SHOULDER],
  [L.L_SHOULDER, L.L_ELBOW], [L.L_ELBOW, L.L_WRIST],
  [L.R_SHOULDER, L.R_ELBOW], [L.R_ELBOW, L.R_WRIST],
  [L.L_SHOULDER, L.L_HIP], [L.R_SHOULDER, L.R_HIP],
  [L.L_HIP, L.R_HIP],
  [L.L_HIP, L.L_KNEE], [L.L_KNEE, L.L_ANKLE],
  [L.R_HIP, L.R_KNEE], [L.R_KNEE, L.R_ANKLE],
  [L.L_ANKLE, L.L_HEEL], [L.L_HEEL, L.L_FOOT],
  [L.R_ANKLE, L.R_HEEL], [L.R_HEEL, L.R_FOOT],
]

const JOINTS = [
  L.L_SHOULDER, L.R_SHOULDER, L.L_ELBOW, L.R_ELBOW,
  L.L_WRIST, L.R_WRIST, L.L_HIP, L.R_HIP,
  L.L_KNEE, L.R_KNEE, L.L_ANKLE, L.R_ANKLE,
]

// ─── Voice coaching ──────────────────────────────────────────────────────────

// Maps raw correction text → spoken coaching phrase.
// null means the cue is visual-only and should not be spoken.
const VOICE_SCRIPT = {
  'Hips too high':                    'Hips too high — bring them down',
  'Hips too low':                     'Hips too low — raise them up',
  'Lower your hips slightly':         'Lower your hips just a touch',
  'Raise your hips slightly':         'Raise your hips slightly',
  'Head down — eyes to floor':        'Drop your head — eyes to the floor',
  "Neutral neck — don't crane up":    'Keep a neutral neck — don\'t look up',
  'Core tight — great form!':         null,
  'Keep breathing steadily':          null,
  'Squat deeper':                     'Squat a little deeper',
  "Don't go past comfortable depth":  null,
  'Left knee caving in':              'Left knee caving in — push it out',
  'Right knee caving in':             'Right knee caving in — push it out',
  'Chest up — back too rounded':      'Chest up — your back is rounding',
  'Hips sagging':                     'Hips are sagging — tighten your core',
  'Arms too far — slow the descent':  'Slow down — tuck your elbows',
  'Back rounded — hinge at hips':     'Hinge at the hips — keep your back flat',
  'Keep bar close to body':           'Keep the bar close to your body',
  'Press the bar fully overhead':     'Lock it out — press all the way overhead',
  'Tuck your ribs — avoid arching':   'Tuck your ribs — avoid arching your back',
  'Elbows flaring too wide':          'Elbows are flaring — tuck them in',
  'Strong pull!':                     null,
  'Solid squat!':                     null,
  'Great push-up form!':              null,
  'Solid bench press!':               null,
  'Strong press!':                    null,
}

const GOOD_FORM_INTERVAL = 10_000  // ms between "good form" announcements
const REPEAT_SUPPRESSION = 8_000   // ms before repeating the same correction
const GLOBAL_COOLDOWN    = 3_000   // ms minimum gap between ANY two utterances

function buildPhrases(name) {
  const n = name ? `${name}, ` : ''
  const goodForm = name ? `Great form ${name}, keep it up` : 'Great form — keep it up'
  return { goodForm, prefix: n }
}

let preferredVoice = null

function loadVoice() {
  if (preferredVoice) return
  const pick = () => {
    const voices = window.speechSynthesis?.getVoices() ?? []
    preferredVoice =
      voices.find(v => /google.*english/i.test(v.name))    ||
      voices.find(v => v.lang === 'en-GB' && !v.localService) ||
      voices.find(v => v.lang === 'en-US' && !v.localService) ||
      voices.find(v => v.lang.startsWith('en'))             ||
      null
  }
  pick()
  if (!preferredVoice) {
    window.speechSynthesis.onvoiceschanged = () => { pick(); window.speechSynthesis.onvoiceschanged = null }
  }
}

function speakPhrase(text) {
  if (!window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const utt = new SpeechSynthesisUtterance(text)
  utt.voice  = preferredVoice
  utt.rate   = 0.92
  utt.pitch  = 1.0
  utt.volume = 1.0
  window.speechSynthesis.speak(utt)
}

// ─── Exercise analysers ──────────────────────────────────────────────────────

function angleDeg(a, b, c) {
  const v1x = a.x - b.x, v1y = a.y - b.y
  const v2x = c.x - b.x, v2y = c.y - b.y
  const dot = v1x * v2x + v1y * v2y
  const mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y)
  if (mag < 1e-6) return 0
  return Math.acos(Math.min(1, Math.max(-1, dot / mag))) * (180 / Math.PI)
}

function mid(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
}

function analyzePlank(lm) {
  const shoulder = mid(lm[L.L_SHOULDER], lm[L.R_SHOULDER])
  const hip      = mid(lm[L.L_HIP],      lm[L.R_HIP])
  const ankle    = mid(lm[L.L_ANKLE],    lm[L.R_ANKLE])
  const ear      = mid(lm[L.L_EAR],      lm[L.R_EAR])

  const hipAngle  = angleDeg(shoulder, hip, ankle)
  const deviation = Math.abs(180 - hipAngle)
  const corrections = []
  let score = 100

  if (deviation > 25) {
    const hipHigh = hip.y < (shoulder.y + ankle.y) / 2 - 0.03
    corrections.push({ text: hipHigh ? 'Hips too high' : 'Hips too low', severity: 'high' })
    score -= 30
  } else if (deviation > 12) {
    const hipHigh = hip.y < (shoulder.y + ankle.y) / 2 - 0.01
    corrections.push({ text: hipHigh ? 'Lower your hips slightly' : 'Raise your hips slightly', severity: 'medium' })
    score -= 12
  }

  const headDrop = ear.y - shoulder.y
  if (headDrop > 0.06) {
    corrections.push({ text: 'Head down — eyes to floor', severity: 'medium' })
    score -= 10
  } else if (headDrop < -0.06) {
    corrections.push({ text: "Neutral neck — don't crane up", severity: 'low' })
    score -= 5
  }

  if (corrections.length === 0) {
    corrections.push({ text: 'Core tight — great form!', severity: 'good' })
    corrections.push({ text: 'Keep breathing steadily', severity: 'good' })
  }

  return { score: Math.max(0, Math.round(score)), corrections }
}

function analyzeSquat(lm) {
  const lKneeAngle = angleDeg(lm[L.L_HIP], lm[L.L_KNEE], lm[L.L_ANKLE])
  const rKneeAngle = angleDeg(lm[L.R_HIP], lm[L.R_KNEE], lm[L.R_ANKLE])
  const avgKnee    = (lKneeAngle + rKneeAngle) / 2
  const corrections = []
  let score = 100

  if (avgKnee > 160) {
    corrections.push({ text: 'Squat deeper', severity: 'medium' })
    score -= 15
  } else if (avgKnee < 70) {
    corrections.push({ text: "Don't go past comfortable depth", severity: 'low' })
    score -= 5
  }

  if (lm[L.L_KNEE].x > lm[L.L_ANKLE].x + 0.06)
    { corrections.push({ text: 'Left knee caving in', severity: 'high' }); score -= 20 }
  if (lm[L.R_KNEE].x < lm[L.R_ANKLE].x - 0.06)
    { corrections.push({ text: 'Right knee caving in', severity: 'high' }); score -= 20 }

  const backAngle = angleDeg(
    mid(lm[L.L_SHOULDER], lm[L.R_SHOULDER]),
    mid(lm[L.L_HIP], lm[L.R_HIP]),
    { x: mid(lm[L.L_HIP], lm[L.R_HIP]).x, y: mid(lm[L.L_HIP], lm[L.R_HIP]).y + 0.1 }
  )
  if (backAngle < 30) {
    corrections.push({ text: 'Chest up — back too rounded', severity: 'high' })
    score -= 20
  }

  if (corrections.length === 0)
    corrections.push({ text: 'Solid squat!', severity: 'good' })

  return { score: Math.max(0, Math.round(score)), corrections }
}

function analyzePushup(lm) {
  const shoulder   = mid(lm[L.L_SHOULDER], lm[L.R_SHOULDER])
  const hip        = mid(lm[L.L_HIP],      lm[L.R_HIP])
  const ankle      = mid(lm[L.L_ANKLE],    lm[L.R_ANKLE])
  const hipAngle   = angleDeg(shoulder, hip, ankle)
  const elbowAngle = (
    angleDeg(lm[L.L_SHOULDER], lm[L.L_ELBOW], lm[L.L_WRIST]) +
    angleDeg(lm[L.R_SHOULDER], lm[L.R_ELBOW], lm[L.R_WRIST])
  ) / 2
  const corrections = []
  let score = 100

  if (Math.abs(180 - hipAngle) > 20) {
    corrections.push({ text: hip.y < (shoulder.y + ankle.y) / 2 ? 'Hips too high' : 'Hips sagging', severity: 'high' })
    score -= 25
  }
  if (elbowAngle < 40) {
    corrections.push({ text: 'Arms too far — slow the descent', severity: 'medium' })
    score -= 10
  }

  if (corrections.length === 0)
    corrections.push({ text: 'Great push-up form!', severity: 'good' })

  return { score: Math.max(0, Math.round(score)), corrections }
}

function analyzeDeadlift(lm) {
  const shoulder = mid(lm[L.L_SHOULDER], lm[L.R_SHOULDER])
  const hip      = mid(lm[L.L_HIP],      lm[L.R_HIP])
  const knee     = mid(lm[L.L_KNEE],     lm[L.R_KNEE])
  const hipAngle = angleDeg(shoulder, hip, knee)
  const corrections = []
  let score = 100

  if (hipAngle < 100) {
    corrections.push({ text: 'Back rounded — hinge at hips', severity: 'high' })
    score -= 25
  }
  if (lm[L.L_WRIST].x > lm[L.L_SHOULDER].x + 0.15 || lm[L.R_WRIST].x < lm[L.R_SHOULDER].x - 0.15) {
    corrections.push({ text: 'Keep bar close to body', severity: 'medium' })
    score -= 15
  }

  if (corrections.length === 0)
    corrections.push({ text: 'Strong pull!', severity: 'good' })

  return { score: Math.max(0, Math.round(score)), corrections }
}

function analyzeShoulderPress(lm) {
  const corrections = []
  let score = 100

  if (lm[L.L_WRIST].y > lm[L.L_SHOULDER].y && lm[L.R_WRIST].y > lm[L.R_SHOULDER].y) {
    corrections.push({ text: 'Press the bar fully overhead', severity: 'medium' })
    score -= 15
  }

  const ribFlare = angleDeg(
    mid(lm[L.L_SHOULDER], lm[L.R_SHOULDER]),
    mid(lm[L.L_HIP], lm[L.R_HIP]),
    { x: mid(lm[L.L_HIP], lm[L.R_HIP]).x, y: mid(lm[L.L_HIP], lm[L.R_HIP]).y + 0.1 }
  )
  if (ribFlare < 25) {
    corrections.push({ text: 'Tuck your ribs — avoid arching', severity: 'medium' })
    score -= 10
  }

  if (corrections.length === 0)
    corrections.push({ text: 'Strong press!', severity: 'good' })

  return { score: Math.max(0, Math.round(score)), corrections }
}

function analyzeBench(lm) {
  const lElbow = angleDeg(lm[L.L_SHOULDER], lm[L.L_ELBOW], lm[L.L_WRIST])
  const rElbow = angleDeg(lm[L.R_SHOULDER], lm[L.R_ELBOW], lm[L.R_WRIST])
  const corrections = []
  let score = 100

  if ((lElbow + rElbow) / 2 > 120) {
    corrections.push({ text: 'Elbows flaring too wide', severity: 'high' })
    score -= 20
  }
  if (corrections.length === 0)
    corrections.push({ text: 'Solid bench press!', severity: 'good' })

  return { score: Math.max(0, Math.round(score)), corrections }
}

function analyzeExercise(exercise, lm) {
  try {
    switch (exercise?.id) {
      case 'plank':    return analyzePlank(lm)
      case 'squat':    return analyzeSquat(lm)
      case 'pushup':   return analyzePushup(lm)
      case 'deadlift': return analyzeDeadlift(lm)
      case 'shoulder': return analyzeShoulderPress(lm)
      case 'bench':    return analyzeBench(lm)
      default:         return { score: 80, corrections: [{ text: 'Hold your position', severity: 'good' }] }
    }
  } catch {
    return { score: 80, corrections: [{ text: 'Detecting...', severity: 'good' }] }
  }
}

// ─── Canvas drawing ──────────────────────────────────────────────────────────

function drawSkeleton(ctx, lm, w, h, score) {
  const accent = score >= 80 ? '#00ff87' : score >= 60 ? '#ffaa00' : '#ff5050'
  ctx.save()

  ctx.lineWidth = 3
  ctx.strokeStyle = accent
  ctx.globalAlpha = 0.85
  for (const [a, b] of CONNECTIONS) {
    const pa = lm[a], pb = lm[b]
    if (!pa || !pb || (pa.visibility ?? 1) < 0.3 || (pb.visibility ?? 1) < 0.3) continue
    ctx.beginPath()
    ctx.moveTo(pa.x * w, pa.y * h)
    ctx.lineTo(pb.x * w, pb.y * h)
    ctx.stroke()
  }

  ctx.globalAlpha = 1
  for (const idx of JOINTS) {
    const p = lm[idx]
    if (!p || (p.visibility ?? 1) < 0.3) continue
    ctx.beginPath()
    ctx.arc(p.x * w, p.y * h, 6, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.strokeStyle = accent
    ctx.lineWidth = 2.5
    ctx.stroke()
  }

  ctx.restore()
}

// ─── Script loader ───────────────────────────────────────────────────────────

const MP_VERSION = '0.5.1675469404'
const MP_CDN = `https://cdn.jsdelivr.net/npm/@mediapipe/pose@${MP_VERSION}`

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return }
    const s = document.createElement('script')
    s.src = src
    s.crossOrigin = 'anonymous'
    s.onload = resolve
    s.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(s)
  })
}

// ─── Score smoother ──────────────────────────────────────────────────────────

function smoothScore(prev, next) {
  if (prev === null) return next
  return Math.round(prev * 0.8 + next * 0.2)
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Camera() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const exercise  = location.state?.exercise

  const videoRef       = useRef(null)
  const canvasRef      = useRef(null)
  const poseRef        = useRef(null)
  const streamRef      = useRef(null)
  const rafRef         = useRef(null)
  const mountedRef     = useRef(true)
  const lastUiRef      = useRef(0)
  const scoreRef       = useRef(null)
  const noPoseTimerRef = useRef(null)

  // Gate: loop only runs after BOTH pose is ready AND user has tapped
  const gestureRef     = useRef(false)  // user tapped Start Session
  const poseReadyRef   = useRef(false)  // MediaPipe initialised
  const loopRunningRef = useRef(false)  // RAF loop already started
  const startedAtRef   = useRef(0)      // timestamp of Start Session tap (ghost-click guard)

  // Voice state kept as refs so the onResults closure always reads current values
  const mutedRef        = useRef(false)
  const lastSpokenRef   = useRef({ text: '', time: 0 })
  const lastGoodFormRef = useRef(0)
  const lastAnyRef      = useRef(0)  // global cooldown across all utterances
  const userName        = localStorage.getItem('formai_name') || ''
  const phrases         = buildPhrases(userName)

  const [status,      setStatus]      = useState('loading')
  const [facingMode,  setFacingMode]  = useState('environment')
  const [score,       setScore]       = useState(null)
  const [corrections, setCorrections] = useState([])
  const [noPose,      setNoPose]      = useState(false)
  const [muted,       setMuted]       = useState(false)
  const [started,     setStarted]     = useState(false)
  const [analysisState, setAnalysisState] = useState('idle') // 'idle'|'loading'|'done'|'error'
  const [analysisText,  setAnalysisText]  = useState('')

  useEffect(() => { if (!exercise) navigate('/select') }, [])

  // ── Session start gate ──────────────────────────────────────────────────────

  // Starts the RAF detection loop only when both conditions are true.
  // Called from both the gesture handler and the pose-ready path so whichever
  // arrives second is the one that actually kicks off the loop.
  function tryStartLoop() {
    if (!gestureRef.current || !poseReadyRef.current || loopRunningRef.current) return
    if (!mountedRef.current) return
    loopRunningRef.current = true
    ;(async function loop() {
      if (!mountedRef.current) return
      const vid = videoRef.current
      if (vid && vid.readyState >= 2 && poseRef.current) {
        try { await poseRef.current.send({ image: vid }) } catch {}
      }
      rafRef.current = requestAnimationFrame(loop)
    })()
  }

  // Called synchronously from the "Start Session" tap — the only place we touch
  // speechSynthesis inside a user gesture, which is what iOS Safari requires.
  function handleStart() {
    // ── iOS speechSynthesis unlock ──
    // speak() called here, directly in the event handler (synchronous stack),
    // creates an audio session tied to this gesture. All subsequent speak()
    // calls in this page load will work without another gesture.
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
      const primer = new SpeechSynthesisUtterance('​') // zero-width space
      primer.volume = 0
      primer.rate   = 10
      window.speechSynthesis.speak(primer)
    }

    gestureRef.current  = true
    startedAtRef.current = Date.now()
    setStarted(true)
    tryStartLoop()  // starts immediately if pose is already ready
  }

  // ── Voice coaching ──────────────────────────────────────────────────────────

  function maybeSpeak(detectedCorrections) {
    if (mutedRef.current || !window.speechSynthesis) return

    const now = Date.now()

    // Global cooldown: enforce a minimum gap between any two utterances
    if (now - lastAnyRef.current < GLOBAL_COOLDOWN) return

    const allGood = detectedCorrections.every(c => c.severity === 'good')

    if (allGood) {
      if (now - lastGoodFormRef.current >= GOOD_FORM_INTERVAL) {
        lastGoodFormRef.current = now
        lastAnyRef.current      = now
        lastSpokenRef.current   = { text: phrases.goodForm, time: now }
        speakPhrase(phrases.goodForm)
      }
      return
    }

    // Speak the highest-priority actionable correction
    const priority = detectedCorrections.find(c => c.severity === 'high') ||
                     detectedCorrections.find(c => c.severity === 'medium') ||
                     detectedCorrections.find(c => c.severity === 'low')

    if (!priority) return

    const basePhrase = VOICE_SCRIPT[priority.text]
    if (!basePhrase) return  // visual-only cue

    const spokenPhrase = phrases.prefix + basePhrase

    // Per-phrase cooldown: same correction needs 8 s before repeating
    const { text: lastText, time: lastTime } = lastSpokenRef.current
    if (spokenPhrase === lastText && now - lastTime < REPEAT_SUPPRESSION) return

    lastSpokenRef.current = { text: spokenPhrase, time: now }
    lastAnyRef.current    = now
    speakPhrase(spokenPhrase)
  }

  function toggleMute() {
    const next = !mutedRef.current
    mutedRef.current = next
    setMuted(next)
    if (next) window.speechSynthesis?.cancel()
  }

  // ── Camera stream ───────────────────────────────────────────────────────────

  const startStream = useCallback(async (mode) => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: mode }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      if (!mountedRef.current) { stream.getTracks().forEach(t => t.stop()); return }
      streamRef.current = stream
      const vid = videoRef.current
      if (vid) { vid.srcObject = stream; await vid.play().catch(() => {}) }
    } catch {
      if (mountedRef.current) setStatus('error')
    }
  }, [])

  function syncCanvas() {
    const vid = videoRef.current, cvs = canvasRef.current
    if (!vid || !cvs) return
    const w = vid.videoWidth || vid.clientWidth
    const h = vid.videoHeight || vid.clientHeight
    if (w && h && (cvs.width !== w || cvs.height !== h)) { cvs.width = w; cvs.height = h }
  }

  // ── Pose init ───────────────────────────────────────────────────────────────

  useEffect(() => {
    mountedRef.current = true
    loadVoice()

    async function init() {
      try {
        await loadScript(`${MP_CDN}/pose.js`)
        if (!mountedRef.current || !window.Pose) throw new Error('Pose not available')

        const localPose = new window.Pose({ locateFile: f => `${MP_CDN}/${f}` })
        localPose.setOptions({
          modelComplexity:        1,
          smoothLandmarks:        true,
          enableSegmentation:     false,
          smoothSegmentation:     false,
          minDetectionConfidence: 0.5,
          minTrackingConfidence:  0.5,
        })

        localPose.onResults(results => {
          if (!mountedRef.current) return
          syncCanvas()
          const cvs = canvasRef.current
          if (!cvs) return
          const ctx = cvs.getContext('2d')
          ctx.clearRect(0, 0, cvs.width, cvs.height)

          if (results.poseLandmarks?.length) {
            clearTimeout(noPoseTimerRef.current)
            setNoPose(false)

            const lm       = results.poseLandmarks
            const analysis = analyzeExercise(exercise, lm)
            scoreRef.current = smoothScore(scoreRef.current, analysis.score)

            drawSkeleton(ctx, lm, cvs.width, cvs.height, scoreRef.current)

            const now = Date.now()
            if (now - lastUiRef.current > 200) {
              lastUiRef.current = now
              setScore(scoreRef.current)
              setCorrections(analysis.corrections)
              maybeSpeak(analysis.corrections)
            }
          } else {
            noPoseTimerRef.current = setTimeout(() => {
              if (mountedRef.current) setNoPose(true)
            }, 1000)
          }
        })

        poseRef.current  = localPose
        poseReadyRef.current = true
        setStatus('detecting')
        await startStream(facingMode)
        tryStartLoop()  // starts loop if user already tapped; otherwise waits
      } catch (e) {
        console.error(e)
        if (mountedRef.current) setStatus('error')
      }
    }

    init()

    return () => {
      mountedRef.current = false
      cancelAnimationFrame(rafRef.current)
      clearTimeout(noPoseTimerRef.current)
      streamRef.current?.getTracks().forEach(t => t.stop())
      poseRef.current?.close?.()
      window.speechSynthesis?.cancel()
    }
  }, [])

  function flipCamera() {
    const next = facingMode === 'environment' ? 'user' : 'environment'
    setFacingMode(next)
    startStream(next)
  }

  function finish() {
    window.speechSynthesis?.cancel()
    navigate('/results', { state: { exercise, score, corrections, live: true } })
  }

  function captureSnapshot() {
    const vid = videoRef.current
    if (!vid || vid.readyState < 2) return null
    const tmp = document.createElement('canvas')
    tmp.width  = vid.videoWidth
    tmp.height = vid.videoHeight
    tmp.getContext('2d').drawImage(vid, 0, 0)
    return tmp.toDataURL('image/jpeg', 0.85).replace(/^data:image\/jpeg;base64,/, '')
  }

  function buildUserText(ex, name) {
    return name
      ? `My name is ${name}. I'm doing ${ex.name}.`
      : `I'm doing ${ex.name}.`
  }

  async function getFullAnalysis() {
    // Ghost-click guard: the Start Session tap can produce a synthetic click
    // on whatever element appears at the same position ~300ms later.
    if (Date.now() - startedAtRef.current < 600) return
    const base64 = captureSnapshot()
    if (!base64) return
    setAnalysisState('loading')
    setAnalysisText('')
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY
    if (!apiKey) {
      setAnalysisState('error')
      setAnalysisText('API key not configured. Add VITE_GEMINI_API_KEY to your .env file.')
      return
    }
    const requestBody = {
      system_instruction: {
        parts: [{
          text: "You are an expert personal trainer. Analyze the user's workout form in this photo and give specific, actionable corrections in 3-4 sentences. Use the user's name if provided. Be direct and encouraging.",
        }],
      },
      contents: [{
        parts: [
          { inline_data: { mimeType: 'image/jpeg', data: base64 } },
          { text: buildUserText(exercise, userName) },
        ],
      }],
    }
    console.log('[FormAI] Gemini request — model: gemini-2.5-flash-lite, image bytes:', base64.length)
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(requestBody),
        }
      )
      const responseText = await res.text()
      console.log('[FormAI] Gemini response status:', res.status, responseText)
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${responseText}`)
      const data = JSON.parse(responseText)
      setAnalysisText(data.candidates[0].content.parts[0].text)
      setAnalysisState('done')
    } catch (err) {
      console.error('[FormAI] Analysis error:', err)
      setAnalysisState('error')
      setAnalysisText('Analysis failed. Please check your API key and try again.')
    }
  }

  if (!exercise) return null

  const scoreColor = score === null ? '' : score >= 80 ? 'score-good' : score >= 60 ? 'score-ok' : 'score-bad'

  return (
    <div className="cam-root">
      <video ref={videoRef} className="cam-video" playsInline muted autoPlay onLoadedMetadata={syncCanvas} />
      <canvas ref={canvasRef} className="cam-canvas" />

      {/* ── Header ── */}
      <div className="cam-header">
        <button className="cam-icon-btn" onClick={() => navigate('/select')} aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="cam-exercise-pill">{exercise.emoji} {exercise.name}</div>

        {score !== null
          ? <div className={`cam-score-chip ${scoreColor}`}>{score}</div>
          : <div style={{ width: 44 }} />
        }
      </div>

      {/* ── Loading ── */}
      {status === 'loading' && (
        <div className="cam-center-overlay">
          <div className="cam-spinner" />
          <p className="cam-overlay-text">Loading AI model…</p>
          <p className="cam-overlay-sub">This takes a few seconds</p>
        </div>
      )}

      {/* ── Error ── */}
      {status === 'error' && (
        <div className="cam-center-overlay">
          <div className="cam-error-icon">⚠</div>
          <p className="cam-overlay-text">Camera access needed</p>
          <p className="cam-overlay-sub">Allow camera permission and try again</p>
          <button className="btn-primary cam-retry-btn" onClick={() => { setStatus('detecting'); startStream(facingMode) }}>
            Retry
          </button>
        </div>
      )}

      {/* ── Start Session overlay ── */}
      {status === 'detecting' && !started && (
        <div className="cam-start-overlay">
          <div className="cam-start-card">
            <div className="cam-start-exercise">{exercise.emoji} {exercise.name}</div>
            <p className="cam-start-hint">
              Position your full body in frame, then tap to begin
            </p>
            <button className="btn-primary cam-start-btn" onClick={handleStart}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Start Session
            </button>
          </div>
        </div>
      )}

      {/* ── No pose hint ── */}
      {status === 'detecting' && started && noPose && (
        <div className="cam-no-pose">Step back so your full body is visible</div>
      )}

      {/* ── Corrections ── */}
      {status === 'detecting' && started && corrections.length > 0 && !noPose && (
        <div className="cam-corrections">
          {corrections.slice(0, 3).map((c, i) => (
            <div key={i} className={`cam-correction cam-correction-${c.severity}`}>
              <span className="cam-correction-icon" aria-hidden="true">
                {c.severity === 'good' ? '✓' : c.severity === 'high' ? '▲' : '→'}
              </span>
              {c.text}
            </div>
          ))}
        </div>
      )}

      {/* ── Footer controls ── */}
      <div className="cam-footer">
        {started && (
          <button
            type="button"
            className="cam-analysis-btn"
            onClick={getFullAnalysis}
            disabled={analysisState === 'loading'}
          >
            {analysisState === 'loading' ? (
              <>
                <div className="cam-btn-spinner" />
                Analyzing…
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                Get Full Analysis
              </>
            )}
          </button>
        )}

        <div className="cam-footer-controls">
          <button type="button" className="cam-icon-btn" onClick={flipCamera} aria-label="Flip camera">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 4v6h6"/><path d="M23 20v-6h-6"/>
              <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15"/>
            </svg>
          </button>

          <button type="button" className="cam-finish-btn btn-primary" onClick={finish}>
            Finish &amp; See Results
          </button>

          <button
            type="button"
            className={`cam-icon-btn cam-mute-btn${muted ? ' cam-muted' : ''}`}
            onClick={toggleMute}
            aria-label={muted ? 'Unmute voice' : 'Mute voice'}
          >
            {muted ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <line x1="23" y1="9" x2="17" y2="15"/>
                <line x1="17" y1="9" x2="23" y2="15"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Analysis overlay ── */}
      {analysisState !== 'idle' && (
        <div className="cam-analysis-overlay" onClick={e => { if (e.target === e.currentTarget) setAnalysisState('idle') }}>
          <div className="cam-analysis-sheet">
            <div className="cam-analysis-header">
              <h3 className="cam-analysis-title">AI Form Analysis</h3>
              <button className="cam-analysis-close" onClick={() => setAnalysisState('idle')} aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {analysisState === 'loading' && (
              <div className="cam-analysis-loading">
                <div className="cam-spinner" />
                <p>Analyzing your {exercise.name} form…</p>
              </div>
            )}

            {(analysisState === 'done' || analysisState === 'error') && (
              <div className="cam-analysis-body">
                <p className="cam-analysis-text">{analysisText}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
