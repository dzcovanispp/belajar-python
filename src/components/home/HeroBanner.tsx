import { ArrowRight, PlayCircle, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { APP } from '../../config'
import type { CatalogLesson } from '../../data/sections/catalog'
import { routes } from '../../routes'
import Container from '../layout/Container'
import HeroIllustrationSVG from './HeroIllustrationSVG'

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
      className="relative overflow-hidden bg-gradient-to-br from-hero-from via-hero-from to-hero-to pb-28 pt-10 sm:pb-32 sm:pt-14"
    >
      {/* Ornamen latar tipis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-white/5"
      />

      <Container className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div className="text-center lg:text-left">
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
        </div>

        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <HeroIllustrationSVG />
        </div>
      </Container>
    </section>
  )
}
