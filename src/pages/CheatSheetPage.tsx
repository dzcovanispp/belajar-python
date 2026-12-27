import { useMemo, useState } from 'react'
import { FileCode2, Search, X } from 'lucide-react'
import Container from '../components/layout/Container'
import CodeBlock from '../components/lesson/CodeBlock'
import { cheatSheet } from '../data/cheatsheet'
import { sections } from '../data/sections/catalog'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

interface CheatGroupView {
  sectionId: number
  title: string
  items: { code: string; note: string }[]
}

/** Perkiraan tinggi satu kartu: 1 baris kode + keterangan. */
function itemWeight(item: { code: string }): number {
  return 3.2 + item.code.split('\n').length * 1.2
}

/**
 * Bagi kelompok ke 2 kolom yang tingginya mirip, urutan tetap (1..k lalu sisanya).
 * Tujuannya supaya kolom pendek tidak menyisakan lubang kosong seperti di CSS grid.
 */
function splitIntoColumns(groups: CheatGroupView[], columnCount: number) {
  if (columnCount <= 1 || groups.length <= 1) return [groups]

  const weights = groups.map(
    (group) =>
      2.5 + group.items.reduce((sum, item) => sum + itemWeight(item), 0),
  )
  const total = weights.reduce((sum, weight) => sum + weight, 0)

  let bestIndex = 1
  let bestDiff = Number.POSITIVE_INFINITY
  let running = 0

  // Coba semua titik potong, pilih yang selisih tinggi kiri-kanannya paling kecil.
  for (let i = 1; i < groups.length; i++) {
    running += weights[i - 1]
    const diff = Math.abs(total - running * 2)
    if (diff < bestDiff) {
      bestDiff = diff
      bestIndex = i
    }
  }

  // Kalau titik potongnya di ujung, cukup satu kolom (misal saat hasil cari cuma 1 bagian).
  if (bestIndex >= groups.length) return [groups]
  return [groups.slice(0, bestIndex), groups.slice(bestIndex)]
}

export default function CheatSheetPage() {
  useDocumentTitle('Ringkasan Sintaks')
  const [query, setQuery] = useState('')

  // Judul bagian diambil dari katalog (satu sumber), bukan ditulis ulang di data contekan.
  const groups = useMemo(
    () =>
      cheatSheet
        .map((group) => ({
          ...group,
          title:
            sections.find((section) => section.id === group.sectionId)?.title ??
            `Bagian ${group.sectionId}`,
        }))
        .sort((a, b) => a.sectionId - b.sectionId),
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return groups
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.code.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [groups, query])

  const columns = useMemo(() => splitIntoColumns(filtered, 2), [filtered])

  return (
    <Container className="py-8">
      {/* Judul + kotak cari */}
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)]">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft text-soft-ink">
            <FileCode2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-ink">Ringkasan Sintaks</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Contekan cepat Python per bagian. Ketik kata seperti print atau
              input untuk mencari.
            </p>
          </div>
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setQuery('')
            }}
            placeholder="Cari sintaks, misal: print, input, int..."
            aria-label="Cari sintaks"
            className="w-full rounded-xl border border-line bg-page py-2.5 pl-9 pr-12 text-sm text-ink outline-none transition-colors focus:border-accent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Daftar contekan per bagian */}
      {filtered.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-ink-muted">
          Belum ada sintaks yang cocok. Coba kata lain.
        </div>
      ) : (
        <div
          className={`mt-6 grid items-start gap-6 ${
            columns.length > 1 ? 'xl:grid-cols-2' : ''
          }`}
        >
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="min-w-0">
              <div className="flex flex-col gap-6">
                {column.map((group) => (
                  <section
                    key={group.sectionId}
                    aria-label={group.title}
                    className="min-w-0"
                  >
                    <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-soft text-xs font-bold text-soft-ink">
                        {group.sectionId}
                      </span>
                      Bagian {group.sectionId}: {group.title}
                    </h2>

                    <div className="mt-3 grid gap-3">
                      {group.items.map((item) => (
                        <div
                          key={item.code}
                          className="min-w-0 rounded-2xl border border-line bg-surface p-3 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)]"
                        >
                          <CodeBlock code={item.code} hideHeader />
                          <p className="mt-2 px-1 text-sm leading-snug text-ink-muted">
                            {item.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  )
}
