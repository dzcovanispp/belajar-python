import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import type { CodeLine } from '../../types/curriculum'

hljs.registerLanguage('python', python)

export interface CodeBlockProps {
  /** Kode mentah (dipakai untuk highlight). */
  code: string
  /** Kalau ada, tiap baris bisa diklik untuk melihat penjelasan singkat. */
  lines?: CodeLine[]
  /** Judul kecil di atas blok kode. */
  label?: string
  /** Sembunyikan judul atas (dipakai kartu yang sudah punya judul sendiri). */
  hideHeader?: boolean
}

interface Segment {
  text: string
  className?: string
}

/** Pecah hasil highlight jadi potongan per baris supaya bisa diklik satu-satu. */
function highlightPerLine(code: string): Segment[][] {
  const html = hljs.highlight(code, { language: 'python' }).value
  const root = new DOMParser().parseFromString(
    `<div>${html}</div>`,
    'text/html',
  ).body.firstElementChild as HTMLElement | null

  const result: Segment[][] = [[]]
  if (!root) return result

  const push = (text: string, className?: string) => {
    if (!text) return
    const parts = text.split('\n')
    parts.forEach((part, index) => {
      if (index > 0) result.push([])
      if (part) result[result.length - 1].push({ text: part, className })
    })
  }

  const walk = (node: Node, className?: string) => {
    if (node.nodeType === Node.TEXT_NODE) {
      push(node.textContent ?? '', className)
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return
    const el = node as HTMLElement
    const cls =
      [className, ...el.className.split(' ')].filter(Boolean).join(' ') ||
      undefined
    if (el.tagName === 'BR') {
      result.push([])
      return
    }
    el.childNodes.forEach((child) => walk(child, cls))
  }

  root.childNodes.forEach((node) => walk(node))
  return result
}

/**
 * Blok kode Python dengan latar gelap lembut (#1B2430) dan highlight sintaks
 * memakai grammar Python bawaan highlight.js.
 * Kalau `lines` diisi, klik satu baris untuk melihat kolom penjelasan di bawahnya.
 */
export default function CodeBlock({
  code,
  lines,
  label,
  hideHeader = false,
}: CodeBlockProps) {
  const [active, setActive] = useState<number | null>(null)
  const explanationRef = useRef<HTMLDivElement>(null)
  const interactive = Boolean(lines && lines.length > 0)
  const rendered = useMemo(() => highlightPerLine(code), [code])

  // Kalau kode diganti (pindah materi), tutup pilihan baris.
  useEffect(() => {
    setActive(null)
  }, [code])

  // Pastikan kotak penjelasan langsung terlihat.
  useEffect(() => {
    if (active !== null) {
      explanationRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }
  }, [active])

  const pick = (index: number) => {
    if (!interactive) return
    setActive((prev) => (prev === index ? null : index))
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-code shadow-[0_12px_30px_-18px_rgba(30,41,59,0.6)]">
      {!hideHeader && (
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
          <span className="text-xs font-medium text-white/70">
            {label ?? 'Contoh Kode Python'}
          </span>
          {interactive && (
            <span className="hidden text-[11px] text-white/60 sm:inline">
              Klik satu baris untuk lihat artinya
            </span>
          )}
        </div>
      )}

      <div className="overflow-x-auto font-mono text-[13px] leading-6 scroll-soft">
        {rendered.map((segments, index) => {
          const note = lines?.[index]?.note
          const isActive = active === index

          return (
            <Fragment key={index}>
              {interactive ? (
                <button
                  type="button"
                  onClick={() => pick(index)}
                  aria-expanded={isActive}
                  className={`flex w-full items-baseline gap-3 px-4 py-0.5 text-left transition-colors focus-visible:-outline-offset-2 focus-visible:outline-white ${
                    isActive ? 'bg-accent/25' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <LineNumber n={index + 1} active={isActive} />
                  <code className="whitespace-pre text-white/90">
                    {segments.map((seg, i) => (
                      <span key={i} className={seg.className}>
                        {seg.text}
                      </span>
                    ))}
                  </code>
                </button>
              ) : (
                <div className="flex items-baseline gap-3 px-4 py-0.5">
                  <LineNumber n={index + 1} active={false} />
                  <code className="whitespace-pre text-white/90">
                    {segments.map((seg, i) => (
                      <span key={i} className={seg.className}>
                        {seg.text}
                      </span>
                    ))}
                  </code>
                </div>
              )}

              {/* Kotak penjelasan langsung di bawah baris terpilih */}
              {isActive && note && (
                <div
                  ref={explanationRef}
                  className="mx-4 my-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white"
                >
                  <span className="font-semibold text-white">Baris {index + 1}:</span>{' '}
                  {note}
                </div>
              )}
            </Fragment>
          )
        })}
      </div>

      {interactive && (
        <div className="border-t border-white/10 px-4 py-2.5 text-xs text-white/70">
          {active === null || !lines?.[active]?.note
            ? 'Belum ada baris dipilih. Klik satu baris di atas untuk lihat artinya.'
            : `Baris ${active + 1} sudah dibuka penjelasannya di atas.`}
        </div>
      )}
    </div>
  )
}

function LineNumber({ n, active }: { n: number; active: boolean }) {
  return (
    <span
      className={`w-5 shrink-0 select-none text-right text-[11px] tabular-nums ${
        active ? 'text-white' : 'text-white/50'
      }`}
      aria-hidden="true"
    >
      {n}
    </span>
  )
}
