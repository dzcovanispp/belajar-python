import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import CheatSheetPage from './pages/CheatSheetPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import { routes } from './routes'

/** Ambil elemen dari hash URL dengan aman; hash yang bukan id valid tidak boleh bikin crash. */
function findTarget(hash: string): Element | null {
  try {
    return document.querySelector(hash)
  } catch {
    return null
  }
}

/** Scroll ke anchor (#peta-bagian) setelah pindah halaman. */
function ScrollToHash() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const target = findTarget(hash)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.patterns.materi} element={<LessonPage />} />
          <Route path={routes.patterns.ringkasan} element={<CheatSheetPage />} />
          <Route path="*" element={<Navigate to={routes.home} replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
