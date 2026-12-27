import { BookOpenCheck, Layers, Save } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { totalSections } from '../../data/sections/catalog'
import Container from '../layout/Container'

interface InfoItem {
  icon: LucideIcon
  title: string
  caption: string
}

/** Jumlah bagian diambil dari katalog, bukan ditulis manual. */
const ITEMS: InfoItem[] = [
  {
    icon: Layers,
    title: `${totalSections} Bagian Bertahap`,
    caption: 'dari paling dasar',
  },
  {
    icon: BookOpenCheck,
    title: 'Contoh & Tugas Praktik',
    caption: 'langsung coba di editor sendiri',
  },
  {
    icon: Save,
    title: 'Progres Tersimpan',
    caption: 'lanjut kapan saja di browser',
  },
]

/** Satu baris strip putih ramping di bawah hero: 3 poin sejajar. */
export default function InfoStrip() {
  return (
    <Container className="relative z-10 -mt-4 sm:-mt-5">
      <div className="fade-up grid gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-[0_10px_28px_-16px_rgba(30,41,59,0.28)] sm:grid-cols-3 sm:items-center sm:gap-2 sm:px-5">
        {ITEMS.map(({ icon: Icon, title, caption }) => (
          <div key={title} className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-soft text-soft-ink">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="min-w-0 text-sm leading-tight">
              <span className="block font-semibold text-ink">{title}</span>
              <span className="mt-0.5 block text-xs text-ink-muted">
                {caption}
              </span>
            </p>
          </div>
        ))}
      </div>
    </Container>
  )
}
