import { useCallback, useState } from 'react'
import {
  ArrowLeft,
  FileCode2,
  Home,
  LayoutGrid,
  PlayCircle,
  Search,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { APP, PORTAL } from '../../config'
import { isCourseComplete, resumeLesson } from '../../data/sections/catalog'
import { useProgress } from '../../hooks/useProgress'
import { routes } from '../../routes'
import Container from './Container'
import QuickSearch from './QuickSearch'

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const location = useLocation()
  const { completed, lastLessonId, hasProgress } = useProgress()
  const allDone = isCourseComplete(completed)
  const nextLesson = resumeLesson(completed, lastLessonId)
  const ctaLabel = allDone
    ? 'Ulangi Belajar'
    : hasProgress
      ? 'Lanjut Belajar'
      : 'Mulai Belajar'
  const ctaTo = routes.materi(nextLesson.slug)
  const onHome = location.pathname === routes.home
  const onRingkasan = location.pathname === routes.ringkasan

  const linkBase = 'rounded-xl px-3 py-2 text-sm font-medium transition-colors'
  const linkIdle = 'text-ink-muted hover:bg-soft hover:text-soft-ink'
  const linkActive = 'bg-soft text-soft-ink'

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <Container className="flex h-16 items-center gap-0.5 sm:gap-2 lg:gap-3">
          <Link
            to={routes.home}
            className="flex shrink-0 items-center gap-2 text-ink"
            aria-label={`${APP.name} — kembali ke Beranda`}
          >
            <img
              src={APP.logo}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className="hidden text-base font-bold sm:block">
              {APP.name}
            </span>
          </Link>

          {/* Kembali ke portal utama. href biasa, jadi terbuka di tab yang sama. */}
          <a
            href={PORTAL.url}
            aria-label={`Kembali ke ${PORTAL.label}`}
            title={`Kembali ke ${PORTAL.label}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-line bg-surface text-sm font-medium text-ink-muted transition-colors hover:border-soft-ink hover:bg-soft hover:text-soft-ink max-[399px]:h-9 max-[399px]:w-9 md:w-auto md:px-3"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{PORTAL.label}</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="ml-auto hidden items-center gap-1 lg:flex"
          >
            <Link
              to={routes.home}
              aria-current={onHome ? 'page' : undefined}
              className={`${linkBase} ${onHome ? linkActive : linkIdle}`}
            >
              Beranda
            </Link>
            <Link to={routes.petaBagian} className={`${linkBase} ${linkIdle}`}>
              Daftar Materi
            </Link>
            <Link
              to={routes.ringkasan}
              aria-current={onRingkasan ? 'page' : undefined}
              className={`${linkBase} ${onRingkasan ? linkActive : linkIdle}`}
            >
              Ringkasan Sintaks
            </Link>
          </nav>

          {/* Navigasi versi HP & tablet */}
          <nav
            aria-label="Navigasi utama versi HP"
            className="ml-auto flex items-center gap-0.5 lg:hidden"
          >
            <Link
              to={routes.home}
              aria-label="Beranda"
              aria-current={onHome ? 'page' : undefined}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl max-[399px]:h-9 max-[399px]:w-9 ${
                onHome ? linkActive : linkIdle
              }`}
            >
              <Home className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to={routes.petaBagian}
              aria-label="Daftar Materi"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-soft hover:text-soft-ink max-[399px]:h-9 max-[399px]:w-9"
            >
              <LayoutGrid className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to={routes.ringkasan}
              aria-label="Ringkasan Sintaks"
              aria-current={onRingkasan ? 'page' : undefined}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl max-[399px]:h-9 max-[399px]:w-9 ${
                onRingkasan ? linkActive : linkIdle
              }`}
            >
              <FileCode2 className="h-5 w-5" aria-hidden="true" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Cari materi cepat"
            aria-haspopup="dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            to={ctaTo}
            aria-label={ctaLabel}
            className="inline-flex h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:min-w-0 sm:px-4"
          >
            <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{ctaLabel}</span>
            <span className="sm:hidden max-[359px]:hidden">Belajar</span>
          </Link>
        </Container>
      </header>

      <QuickSearch open={searchOpen} onClose={closeSearch} />
    </>
  )
}
