import { Routes, Route } from 'react-router-dom'
import TechvillePage from './pages/TechvillePage'
import BrightmindsPage from './pages/BrightmindsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TechvillePage />} />
          <Route path="/brightminds" element={<BrightmindsPage />} />
      <Route path="/techville" element={<TechvillePage />} />
  
    </Routes>
  )
}
