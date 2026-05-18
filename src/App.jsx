import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import ExerciseSelector from './pages/ExerciseSelector'
import Camera from './pages/Camera'
import Results from './pages/Results'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<Landing />} />
        <Route path="/welcome"  element={<Onboarding />} />
        <Route path="/select"   element={<ExerciseSelector />} />
        <Route path="/upload"   element={<Camera />} />
        <Route path="/results"  element={<Results />} />
      </Routes>
    </BrowserRouter>
  )
}
