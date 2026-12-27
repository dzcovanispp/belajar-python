import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { allLessons } from '../../data/sections/catalog'
import type { CatalogLesson } from '../../data/sections/catalog'
import { quickSearch, useQuickSearchOpen } from '../../hooks/useQuickSearch'
import { routes } from '../../routes'

function scoreToken(lesson: CatalogLesson, token: string): number {
  const title = lesson.title.toLowerCase()
  const id = lesson.id.toLowerCase()
  if (id === token) return 100
  if (title.startsWith(token)) return 80
  if (title.includes(token)) return 60
  if (id.startsWith(token)) return 50
  const keywords = lesson.keywords ?? []
  if (keywords.some((word) => word.toLowerCase() === token)) return 45
  if (keywords.some((word) => word.toLowerCase().includes(token))) return 30
  if (lesson.sectionTitle.toLowerCase().includes(token)) return 10
  return 0
}

/** Semua kata dalam pencarian harus cocok; nilainya dijumlah supaya yang paling pas di atas. */
function score(lesson: CatalogLesson, query: string): number {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return 0
  let total = 0
  for (const token of tokens) {
    const value = scoreToken(lesson, token)
    if (value === 0) return 0
    total += value
  }
  return total
}

export default function QuickSearch() {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const open = useQuickSearchOpen()
  const onClose = quickSearch.close

  // Pintasan `/` membuka modal ini dari halaman mana pun (kecuali sedang mengetik).
  useEffect(() => {
    if (open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey)
        return
      const target = event.target as HTMLElement | null
      if (target) {
        const tag = target.tagName
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        )
          return
      }
      event.preventDefault()
      quickSearch.open()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open) return
    setQuery('')
    const previousFocus = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      // Biarkan Tab berputar di dalam kotak pencarian saja.
      if (event.key !== 'Tab') return
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'input, button:not([disabled])',
      )
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      // Kembalikan fokus ke tombol yang tadi dipakai membuka pencarian.
      previousFocus?.focus()
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim()
    if (!q) return allLessons.slice(0, 6)
    return allLessons
      .map((lesson) => ({ lesson, value: score(lesson, q) }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
      .map((item) => item.lesson)
  }, [query])

  if (!open) return null

  const go = (lesson: CatalogLesson) => {
    navigate(routes.materi(lesson.slug))
    onClose()
  }

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && results.length > 0) go(results[0])
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 px-4 py-6 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Cari materi cepat"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-20px_rgba(30,41,59,0.5)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKey}
            aria-label="Kata kunci pencarian materi"
            placeholder="Cari materi, misal: print, if, loop, def..."
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-ink-muted"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-[min(20rem,calc(100dvh-12rem))] overflow-y-auto p-2 scroll-soft">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-ink-muted">
              Belum ketemu. Coba kata lain.
            </li>
          ) : (
            results.map((lesson) => (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() => go(lesson)}
                  className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-soft/60"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-soft text-xs font-semibold text-soft-ink">
                    {lesson.id}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink">
                      {lesson.title}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-ink-muted">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      Bagian {lesson.sectionId}
                    </span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}
