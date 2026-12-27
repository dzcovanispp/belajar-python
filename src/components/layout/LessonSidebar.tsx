import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { BookOpen, CheckCircle2, ChevronDown, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sections } from '../../data/sections/catalog'
import { useMediaQuery, WIDE_SCREEN_QUERY } from '../../hooks/useMediaQuery'
import { useProgress } from '../../hooks/useProgress'
import { routes } from '../../routes'

/** Id elemen daftar materi; dipakai tombol di LessonPage lewat aria-controls. */
export const SIDEBAR_ID = 'daftar-materi'

const SidebarCloseContext = createContext<() => void>(() => {})

interface LessonSidebarProps {
  currentLessonId?: string
  open: boolean
  onClose: () => void
}

/**
 * Daftar materi model accordion (satu grup per bagian di katalog).
 * - Di layar lebar: panel tipis di kiri (bisa ditutup dengan 1 klik).
 * - Di HP: jadi laci (drawer) dari kiri.
 */
export default function LessonSidebar({
  currentLessonId,
  open,
  onClose,
}: LessonSidebarProps) {
  const { completed } = useProgress()
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  const isDrawer = open && !isWideScreen
  const asideRef = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState<number | null>(() => {
    const current = sections.find((section) =>
      section.lessons.some((lesson) => lesson.id === currentLessonId),
    )
    return current ? current.id : (sections[0]?.id ?? null)
  })

  // Saat pindah materi, buka otomatis bagian yang sedang dipelajari.
  useEffect(() => {
    const current = sections.find((section) =>
      section.lessons.some((lesson) => lesson.id === currentLessonId),
    )
    if (current) setExpanded(current.id)
  }, [currentLessonId])

  // Laci di HP: fokus pindah ke daftar, Tab berputar di dalamnya, Esc menutup,
  // dan halaman di belakang dikunci supaya tidak ikut ter-scroll.
  useEffect(() => {
    if (!isDrawer) return
    const aside = asideRef.current
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    aside?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !aside) return
      const focusables = aside.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || active === aside) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      // Kembalikan fokus ke tombol yang tadi dipakai membuka daftar.
      previousFocus?.focus()
    }
  }, [isDrawer, onClose])

  if (!open) return null

  return (
    <SidebarCloseContext.Provider value={onClose}>
      {/* Latar redup khusus HP */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
      />

      <aside
        id={SIDEBAR_ID}
        ref={asideRef}
        tabIndex={-1}
        aria-label="Daftar materi"
        className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-line bg-surface outline-none lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:w-64 lg:max-w-none lg:shrink-0"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-ink">
            <BookOpen className="h-4 w-4 text-soft-ink" aria-hidden="true" />
            Daftar Materi
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar materi"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2 scroll-soft">
          {sections.map((section) => {
            const isOpen = expanded === section.id
            const done = section.lessons.filter((lesson) =>
              completed.includes(lesson.id),
            ).length

            return (
              <div key={section.id} className="mb-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : section.id)}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-soft/60"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-soft text-xs font-bold text-soft-ink">
                    {section.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-snug text-ink">
                      {section.title}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      {done}/{section.lessons.length} selesai
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <ul className="ml-4 mt-1 space-y-0.5 border-l border-line pl-2">
                    {section.lessons.map((lesson) => (
                      <SidebarItem
                        key={lesson.id}
                        id={lesson.id}
                        slug={lesson.slug}
                        title={lesson.title}
                        active={lesson.id === currentLessonId}
                        done={completed.includes(lesson.id)}
                      />
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>
      </aside>
    </SidebarCloseContext.Provider>
  )
}

function SidebarItem({
  id,
  slug,
  title,
  active,
  done,
}: {
  id: string
  slug: string
  title: string
  active: boolean
  done: boolean
}) {
  const close = useContext(SidebarCloseContext)

  return (
    <li>
      <Link
        to={routes.materi(slug)}
        onClick={close}
        aria-current={active ? 'page' : undefined}
        className={`flex items-start gap-2 rounded-xl px-2.5 py-2.5 text-sm transition-colors ${
          active
            ? 'bg-soft font-semibold text-soft-ink'
            : 'text-ink-muted hover:bg-soft/60 hover:text-ink'
        }`}
      >
        <span className="mt-0.5 w-7 shrink-0 text-xs font-medium">{id}</span>
        <span className="min-w-0 flex-1 leading-snug">{title}</span>
        {done && (
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-soft-ink"
            role="img"
            aria-label="Sudah selesai"
          />
        )}
      </Link>
    </li>
  )
}
