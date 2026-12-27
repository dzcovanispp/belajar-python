import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  List,
  Menu,
  PenLine,
  Puzzle,
  Terminal,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CodeBlock from '../components/lesson/CodeBlock'
import PracticeCard from '../components/lesson/PracticeCard'
import LessonSidebar, { SIDEBAR_ID } from '../components/layout/LessonSidebar'
import { findLessonBySlug, lessonNeighbors } from '../data/sections/catalog'
import type { CatalogLesson } from '../data/sections/catalog'
import { useMediaQuery, WIDE_SCREEN_QUERY } from '../hooks/useMediaQuery'
import { progressStore, useProgress } from '../hooks/useProgress'
import { routes } from '../routes'
import type { CodeExample } from '../types/curriculum'

/** Satu contoh kode: judul "ini untuk apa", blok kode, dan hasil di layar. */
function ExampleBlock({
  example,
  index,
  total,
}: {
  example: CodeExample
  index: number
  total: number
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <h3 className="text-[15px] font-semibold leading-snug text-ink">
        <span className="mr-2 text-xs font-bold uppercase tracking-wide text-soft-ink">
          Contoh {index + 1}
          {total > 1 ? `/${total}` : ''}
        </span>
        {example.title}
      </h3>

      <div className="mt-3">
        <CodeBlock
          code={example.codeLines.map((line) => line.code).join('\n')}
          lines={example.codeLines}
        />
      </div>

      {example.output && (
        <div className="mt-3 rounded-xl border border-line bg-page p-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-soft-ink">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            Hasil di layar
          </p>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink scroll-soft">
            {example.output}
          </pre>
        </div>
      )}
    </div>
  )
}

export default function LessonPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const lesson = slug ? findLessonBySlug(slug) : undefined
  const { isCompleted } = useProgress()
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Di HP daftar materi mulai tertutup; di layar lebar mulai terbuka.
  useEffect(() => {
    setSidebarOpen(isWideScreen)
  }, [isWideScreen])

  // Laci daftar materi di HP: tombol Esc menutup, dan halaman di belakang dikunci.
  const isDrawer = sidebarOpen && !isWideScreen
  useEffect(() => {
    if (!isDrawer) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isDrawer])

  const { prev: prevLesson, next: nextLesson } = lesson
    ? lessonNeighbors(lesson.id)
    : {}

  // Catat materi terakhir yang dibuka.
  useEffect(() => {
    if (lesson) progressStore.setLastLesson(lesson.id)
  }, [lesson])

  const examples = lesson?.examples ?? []
  const parts = lesson?.parts ?? []
  const practice = lesson?.practice ?? []
  const hasContent = Boolean(
    lesson?.summary || examples.length > 0 || parts.length > 0,
  )

  const closeSidebar = () => {
    if (!isWideScreen) setSidebarOpen(false)
  }

  const finishAndNext = () => {
    if (!lesson) return
    progressStore.markComplete(lesson.id)
    navigate(nextLesson ? routes.materi(nextLesson.slug) : routes.home)
  }

  return (
    <div className="flex">
      <LessonSidebar
        currentLessonId={lesson?.id}
        open={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto w-full max-w-4xl">
          {/* Baris atas: tombol daftar materi + breadcrumb */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((open) => !open)}
              aria-expanded={sidebarOpen}
              aria-controls={SIDEBAR_ID}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-hero-to/60 hover:bg-soft"
            >
              {sidebarOpen ? (
                <Menu className="h-4 w-4" aria-hidden="true" />
              ) : (
                <List className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="lg:hidden">Pilih Materi Lain</span>
              <span className="hidden lg:inline">
                {sidebarOpen ? 'Sembunyikan Daftar' : 'Daftar Materi'}
              </span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted"
            >
              <Link to={routes.home} className="hover:text-soft-ink">
                Beranda
              </Link>
              {lesson && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>Bagian {lesson.sectionId}</span>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-ink">
                    {lesson.id} {lesson.title}
                  </span>
                </>
              )}
            </nav>
          </div>

          {!lesson ? (
            <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
              <h1 className="text-2xl font-bold text-ink">
                Materi tidak ditemukan
              </h1>
              <p className="mt-2 text-sm text-ink-muted">
                Coba cari lewat tombol pencarian di atas.
              </p>
              <Link
                to={routes.home}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          ) : !hasContent ? (
            <EmptyLesson lesson={lesson} nextLesson={nextLesson} />
          ) : (
            <>
              <header className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-soft-ink">
                  Bagian {lesson.sectionId} · {lesson.sectionTitle}
                </p>
                <h1 className="mt-1 flex items-center gap-2 text-2xl font-bold text-ink sm:text-3xl">
                  {lesson.id} {lesson.title}
                  {isCompleted(lesson.id) && (
                    <CheckCircle2
                      className="h-6 w-6 shrink-0 text-emerald-700"
                      aria-label="Materi sudah selesai"
                    />
                  )}
                </h1>
                {isCompleted(lesson.id) && (
                  <button
                    type="button"
                    onClick={() => progressStore.unmarkComplete(lesson.id)}
                    className="mt-1.5 text-xs font-medium text-ink-muted underline underline-offset-2 transition-colors hover:text-soft-ink"
                  >
                    Tandai belum selesai
                  </button>
                )}
              </header>

              {lesson.summary && (
                <div className="mt-5 rounded-2xl border border-line bg-surface p-5">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-soft-ink">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Intinya Apa?
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink">
                    {lesson.summary}
                  </p>
                </div>
              )}

              {/* Bedah kode: ini bagian apa, tugasnya apa */}
              {parts.length > 0 && (
                <section aria-label="Bedah kode" className="mt-6">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                    <Puzzle className="h-4 w-4 text-soft-ink" aria-hidden="true" />
                    Ini untuk apa?
                  </h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {parts.map((part) => (
                      <div
                        key={part.part}
                        className="min-w-0 rounded-2xl border border-line bg-surface p-4"
                      >
                        <code className="block overflow-x-auto whitespace-pre font-mono text-[13px] font-semibold text-soft-ink scroll-soft">
                          {part.part}
                        </code>
                        <p className="mt-2 text-sm leading-relaxed text-ink">
                          {part.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Contoh kode lengkap */}
              {examples.length > 0 && (
                <section aria-label="Contoh kode" className="mt-6">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                    <Terminal
                      className="h-4 w-4 text-soft-ink"
                      aria-hidden="true"
                    />
                    Contoh Kode
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    Klik satu baris di dalam kode untuk melihat artinya.
                  </p>
                  <div className="mt-3 flex flex-col gap-4">
                    {examples.map((example, i) => (
                      <ExampleBlock
                        key={example.title}
                        example={example}
                        index={i}
                        total={examples.length}
                      />
                    ))}
                  </div>
                </section>
              )}

              {lesson.cautions && lesson.cautions.length > 0 && (
                <div className="mt-6 rounded-2xl border border-warn-ink/15 bg-warn-soft p-4">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-warn-ink">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    Hati-hati!
                  </h2>
                  <ul className="mt-2 space-y-1.5">
                    {lesson.cautions.map((caution) => (
                      <li
                        key={caution}
                        className="flex gap-2 text-sm leading-relaxed text-warn-ink"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warn-ink" />
                        {caution}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tugas praktik dikerjakan di editor sendiri */}
              {practice.length > 0 && (
                <section aria-label="Tugas praktik" className="mt-8">
                  <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                    <PenLine className="h-4 w-4 text-soft-ink" aria-hidden="true" />
                    Tugas Praktik
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    Kerjakan di editor kode kamu sendiri. Web ini tidak menilai
                    jawaban; hasilnya langsung kelihatan saat program
                    dijalankan.
                  </p>
                  <div className="mt-3 flex flex-col gap-4">
                    {practice.map((task, i) => (
                      <PracticeCard key={task.title} task={task} index={i} />
                    ))}
                  </div>
                </section>
              )}

              {/* Navigasi bawah */}
              <nav
                aria-label="Navigasi materi"
                className="sticky bottom-0 z-20 mt-8 flex items-center justify-between gap-3 border-t border-line bg-page/95 py-3 backdrop-blur"
              >
                {prevLesson ? (
                  <Link
                    to={routes.materi(prevLesson.slug)}
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Materi Sebelumnya</span>
                    <span className="sm:hidden">Sebelumnya</span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}

                <button
                  type="button"
                  onClick={finishAndNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  {nextLesson
                    ? isCompleted(lesson.id)
                      ? 'Lanjut'
                      : 'Tandai Selesai & Lanjut'
                    : isCompleted(lesson.id)
                      ? 'Kembali ke Beranda'
                      : 'Tandai Selesai'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** Materi yang belum punya isi (summary/kode kosong). */
function EmptyLesson({
  lesson,
  nextLesson,
}: {
  lesson: CatalogLesson
  nextLesson?: CatalogLesson
}) {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-soft-ink">
        Bagian {lesson.sectionId} · {lesson.sectionTitle}
      </p>
      <h1 className="mt-1 text-2xl font-bold text-ink">
        {lesson.id} {lesson.title}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        Materi ini belum ditulis. Sampai jumpa di bagian berikutnya.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          to={routes.home}
          className="inline-flex items-center gap-2 rounded-xl bg-soft px-4 py-2.5 text-sm font-semibold text-soft-ink transition-colors hover:bg-soft/70"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
        {nextLesson && (
          <Link
            to={routes.materi(nextLesson.slug)}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Materi Berikutnya
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}
