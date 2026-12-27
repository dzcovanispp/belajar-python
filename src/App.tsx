import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import QuickSearch from './components/layout/QuickSearch'
import CheatSheetPage from './pages/CheatSheetPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import { routes } from './routes'

/**
 * Cari elemen berdasarkan id dari hash URL tanpa melempar error.
 * Hash seperti `#123` atau `#peta%20bagian` cuma menghasilkan null, tidak bikin halaman blank.
 */
function findTarget(hash: string): Element | null {
  try {
    const id = decodeURIComponent(hash.slice(1))
    return id ? document.getElementById(id) : null
  } catch {
    return null
  }
}

/** Scroll ke anchor (#peta-bagian) setelah pindah halaman, atau ke atas untuk halaman baru. */
function ScrollToHash() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      // 'instant' supaya halaman baru langsung terlihat dari atas, tidak meluncur pelan.
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const target = findTarget(hash)
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      behavior: reduceMotion ? 'instant' : 'smooth',
      block: 'start',
    })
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
      <QuickSearch />
    </BrowserRouter>
  )
}
