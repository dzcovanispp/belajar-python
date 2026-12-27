import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import FeatureCards from '../components/home/FeatureCards'
import HeroBanner from '../components/home/HeroBanner'
import ProgressTools from '../components/home/ProgressTools'
import {
  countCompletedLessons,
  isCourseComplete,
  resumeLesson,
  sections,
  totalLessons,
  totalSections,
} from '../data/sections/catalog'
import { useProgress } from '../hooks/useProgress'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { routes } from '../routes'

export default function HomePage() {
  useDocumentTitle()
  const { completed, lastLessonId, hasProgress } = useProgress()
  const doneCount = countCompletedLessons(completed)
  const percent =
    totalLessons === 0 ? 0 : Math.round((doneCount / totalLessons) * 100)

  // Hero cuma bilang "Lanjut: ..." kalau memang sudah ada progres.
  // Pemula total tetap melihat "Mulai Belajar".
  const nextLesson = resumeLesson(completed, lastLessonId)
  const allDone = isCourseComplete(completed)

  return (
    <div>
      <HeroBanner
        targetLesson={nextLesson}
        hasProgress={hasProgress}
        allDone={allDone}
      />

      <FeatureCards />

      <Container
        id={routes.petaAnchorId}
        className="scroll-mt-20 pb-16 pt-10 sm:pt-14"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Peta {totalSections} Bagian Belajar
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Semua bagian bisa dibuka kapan saja.
            </p>
          </div>

          <div className="w-full sm:w-72">
            <p className="text-sm font-medium text-ink">
              Progres Kamu: {doneCount} dari {totalLessons} Materi
            </p>
            <div
              className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-soft"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalLessons}
              aria-valuenow={doneCount}
              aria-label="Progres belajar keseluruhan"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-hero-from to-hero-to transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
            {allDone && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-soft-ink">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-soft-ink"
                  aria-hidden="true"
                />
                Semua materi sudah selesai.
              </p>
            )}
          </div>
        </div>

        <ProgressTools />

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {sections.map((section) => {
            const done = section.lessons.filter((lesson) =>
              completed.includes(lesson.id),
            ).length
            const total = section.lessons.length
            const finished = total > 0 && done === total
            const first = section.lessons[0]

            return (
              <Link
                key={section.id}
                to={first ? routes.materi(first.slug) : routes.home}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)] transition-all hover:-translate-y-0.5 hover:border-hero-to/60"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft text-base font-bold text-soft-ink">
                    {section.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-ink">
                      Bagian {section.id}: {section.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-ink-muted">
                      {section.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      finished ? 'text-soft-ink' : 'text-ink-muted'
                    }`}
                  >
                    {finished && (
                      <CheckCircle2
                        className="h-4 w-4 text-soft-ink"
                        aria-hidden="true"
                      />
                    )}
                    {done}/{total} selesai
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-soft px-3.5 py-2 text-sm font-semibold text-soft-ink transition-colors group-hover:bg-hero-from group-hover:text-white">
                    Buka Bagian
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </Container>
    </div>
  )
}
