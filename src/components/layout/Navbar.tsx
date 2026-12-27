import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  FileCode2,
  LayoutGrid,
  PlayCircle,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { APP, CPP, PORTAL } from '../../config'
import {
  countCompletedLessons,
  isCourseComplete,
  resumeLesson,
  totalLessons,
} from '../../data/sections/catalog'
import { useProgress } from '../../hooks/useProgress'
import { routes } from '../../routes'
import Container from './Container'

/** Tinggi navbar (56px), dipakai juga untuk rootMargin pengamat hero. */
const NAV_HEIGHT = 56

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const { completed, lastLessonId, hasProgress } = useProgress()

  const allDone = isCourseComplete(completed)
  const nextLesson = resumeLesson(completed, lastLessonId)
  const doneCount = countCompletedLessons(completed)
  const percent =
    totalLessons === 0 ? 0 : Math.round((doneCount / totalLessons) * 100)

  const ctaLabel = allDone
    ? `Ulangi ${nextLesson.id}`
    : hasProgress
      ? `Lanjut ${nextLesson.id}`
      : 'Mulai Belajar'
  const ctaTo = routes.materi(nextLesson.slug)

  const onHome = location.pathname === routes.home
  const onRingkasan = location.pathname === routes.ringkasan
  const onKurikulumOnly =
    onHome && location.hash === `#${routes.petaAnchorId}`

  // Dropdown pindah kursus: tutup saat klik di luar atau tekan Esc.
  useEffect(() => {
    if (!menuOpen) return
    const onPointer = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  // Tutup dropdown saat pindah halaman.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search, location.hash])

  // Di Beranda tanpa progres: CTA berubah solid setelah hero ter-scroll lewat.
  const [pastHero, setPastHero] = useState(false)
  useEffect(() => {
    if (!onHome) {
      setPastHero(false)
      return
    }
    const hero = document.getElementById('beranda')
    if (!hero || typeof IntersectionObserver === 'undefined') {
      setPastHero(false)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`, threshold: 0 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [onHome])

  const ctaSolid = hasProgress || allDone || !onHome || pastHero

  const linkBase = 'rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors'
  const linkIdle = 'text-ink-muted hover:text-soft-ink'
  const linkActive = 'text-soft-ink'
  const iconBase =
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors min-[360px]:h-10 min-[360px]:w-10'

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
        <Container className="flex h-14 items-center gap-1.5 sm:gap-2">
          {/* Kiri: Belajar IT / [Logo] Python ▾ */}
          <div className="flex min-w-0 items-center gap-1 sm:gap-1.5">
            <a
              href={PORTAL.url}
              aria-label={`Kembali ke ${PORTAL.crumb}`}
              title={`Kembali ke ${PORTAL.crumb}`}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg px-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 shrink-0 sm:hidden"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">{PORTAL.crumb}</span>
              <span className="sm:hidden">IT</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden select-none text-sm text-line-strong sm:inline"
            >
              /
            </span>

            <div ref={menuRef} className="relative flex shrink-0 items-center">
              <Link
                to={routes.home}
                aria-label={`${APP.name} — kembali ke Beranda`}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-1 transition-colors hover:bg-soft"
              >
                <img
                  src={APP.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0 object-contain"
                />
                <span className="text-sm font-bold text-ink">
                  {APP.shortName}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label="Pindah kursus belajar"
                title="Pindah kursus belajar"
                className="inline-flex h-9 w-7 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {menuOpen && (
                <div className="absolute left-0 top-full z-50 mt-1.5 w-56 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-[0_18px_40px_-18px_rgba(30,41,59,0.35)]">
                  <p className="px-2.5 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Pindah kursus
                  </p>
                  <div role="menu" aria-label="Pindah kursus belajar">
                    <Link
                      to={routes.home}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      aria-current="page"
                      className="flex items-center gap-2.5 rounded-xl bg-soft px-2.5 py-2 text-sm font-semibold text-soft-ink"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface">
                        <img
                          src={APP.logo}
                          alt=""
                          width={18}
                          height={18}
                          className="h-[18px] w-[18px] object-contain"
                        />
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {APP.name}
                      </span>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <a
                      href={CPP.url}
                      role="menuitem"
                      className="mt-0.5 flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-soft hover:text-soft-ink"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface">
                        <img
                          src={CPP.logo}
                          alt=""
                          width={18}
                          height={18}
                          className="h-[18px] w-[18px] object-contain"
                        />
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {CPP.label}
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Garis pemisah tipis: identitas | navigasi */}
            <span
              aria-hidden="true"
              className="mx-0.5 h-5 w-px shrink-0 bg-line sm:mx-1"
            />

            {/* Navigasi utama: sejajar di kiri setelah Course Switcher */}
            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-0.5 md:flex"
            >
              <Link
                to={routes.petaBagian}
                aria-current={onKurikulumOnly ? 'location' : undefined}
                className={`${linkBase} ${onKurikulumOnly ? linkActive : linkIdle}`}
              >
                Kurikulum
              </Link>
              <Link
                to={routes.ringkasan}
                aria-current={onRingkasan ? 'page' : undefined}
                className={`${linkBase} ${onRingkasan ? linkActive : linkIdle}`}
              >
                Sintaks
              </Link>
            </nav>

            {/* Versi HP: ikon saja, tetap di kiri (tidak di tengah) */}
            <nav
              aria-label="Navigasi utama versi HP"
              className="flex items-center gap-0.5 md:hidden"
            >
              <Link
                to={routes.petaBagian}
                aria-label="Kurikulum"
                className={`${iconBase} text-ink-muted hover:bg-soft hover:text-soft-ink`}
              >
                <LayoutGrid className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to={routes.ringkasan}
                aria-label="Sintaks"
                aria-current={onRingkasan ? 'page' : undefined}
                className={`${iconBase} ${
                  onRingkasan
                    ? 'bg-soft text-soft-ink'
                    : 'text-ink-muted hover:bg-soft hover:text-soft-ink'
                }`}
              >
                <FileCode2 className="h-5 w-5" aria-hidden="true" />
              </Link>
            </nav>
          </div>

          {/* Kanan: Smart CTA */}
          <div className="ml-auto flex shrink-0 items-center">
            <Link
              to={ctaTo}
              aria-label={ctaLabel}
              title={ctaLabel}
              className={`inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xl px-2.5 text-sm font-semibold transition-colors min-[360px]:h-10 sm:px-3 lg:px-4 ${
                ctaSolid
                  ? 'bg-accent text-white hover:bg-accent-hover'
                  : 'border border-accent/25 bg-surface text-accent hover:border-accent/40 hover:bg-soft'
              }`}
            >
              <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{ctaLabel}</span>
              {(hasProgress || allDone) && (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-8 overflow-hidden rounded-full bg-white/30 md:block"
                >
                  <span
                    className="block h-full rounded-full bg-white transition-[width] duration-500 ease-out"
                    style={{ width: `${allDone ? 100 : percent}%` }}
                  />
                </span>
              )}
            </Link>
          </div>
        </Container>
      </header>
    </>
  )
}
