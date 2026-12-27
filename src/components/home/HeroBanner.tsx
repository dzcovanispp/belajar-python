import { ArrowRight, PlayCircle, RotateCcw, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { APP } from '../../config'
import type { CatalogLesson } from '../../data/sections/catalog'
import { quickSearch } from '../../hooks/useQuickSearch'
import { routes } from '../../routes'
import Container from '../layout/Container'
import HeroCodePreview from './HeroCodePreview'

interface HeroBannerProps {
  /** Materi yang dibuka saat tombol ditekan. Kosong = belum ada materi sama sekali. */
  targetLesson?: CatalogLesson
  /** Kalau sudah ada progres, label berubah jadi "Lanjut: [Materi]". */
  hasProgress: boolean
  /** Semua materi sudah selesai: tombol mengajak mengulang dari materi pertama. */
  allDone?: boolean
}

/**
 * Banner utama Beranda. Semua tujuannya datang dari props/katalog,
 * tidak ada slug materi yang ditulis langsung di sini.
 */
export default function HeroBanner({
  targetLesson,
  hasProgress,
  allDone = false,
}: HeroBannerProps) {
  const continueMode = hasProgress && Boolean(targetLesson)
  const label = allDone
    ? 'Ulangi dari Awal'
    : continueMode
      ? `Lanjut: ${targetLesson?.title}`
      : 'Mulai Belajar'
  const to = targetLesson ? routes.materi(targetLesson.slug) : routes.home
  const PlayIcon = allDone ? RotateCcw : continueMode ? PlayCircle : ArrowRight

  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-gradient-to-br from-hero-from via-hero-from to-hero-to pb-24 pt-10 sm:pb-28 sm:pt-14"
    >
      {/* Pola blueprint grid putih sangat halus */}
      <div
        aria-hidden="true"
        className="hero-blueprint pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-12">
        <div className="fade-up text-center lg:text-left">
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {APP.title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-white sm:text-lg lg:mx-0">
            Materi + contoh kode lengkap, latihan praktik di editor kamu sendiri.
          </p>
          <Link
            to={to}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cream px-6 py-3 text-base font-semibold text-ink shadow-lg shadow-ink/25 transition-colors hover:bg-cream-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <PlayIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="max-w-[16rem] truncate sm:max-w-none">
              {label}
            </span>
          </Link>

          {/* Cari cepat materi, tepat di bawah tombol utama */}
          <div className="mt-4 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={quickSearch.open}
              aria-label="Cari materi cepat (tekan /)"
              aria-haspopup="dialog"
              className="inline-flex w-full max-w-sm items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-left text-sm text-white/80 backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">
                Cari materi, misal: print atau def...
              </span>
              <kbd className="hidden shrink-0 rounded border border-white/25 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] leading-none text-white/80 sm:inline">
                /
              </kbd>
            </button>
          </div>
        </div>

        <div
          className="fade-up mx-auto w-full max-w-md"
          style={{ animationDelay: '120ms' }}
        >
          <HeroCodePreview />
        </div>
      </Container>

      {/* Wave divider melengkung, menyatu ke latar halaman */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full fill-page sm:h-16"
      >
        <path d="M0,52 C220,92 470,4 720,34 C960,64 1210,96 1440,44 L1440,90 L0,90 Z" />
      </svg>
    </section>
  )
}
