import { ClipboardCheck, Layers, Save } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { totalSections } from '../../data/sections/catalog'
import Container from '../layout/Container'

interface Feature {
  icon: LucideIcon
  title: string
  caption: string
}

/** Jumlah bagian diambil dari katalog, bukan ditulis manual. */
const FEATURES: Feature[] = [
  {
    icon: Layers,
    title: `${totalSections} Bagian Bertahap`,
    caption: 'Belajar pelan-pelan dari paling dasar.',
  },
  {
    icon: ClipboardCheck,
    title: 'Contoh & Tugas Praktik',
    caption: 'Tiap materi ada contoh kode dan tugas untuk dicoba sendiri.',
  },
  {
    icon: Save,
    title: 'Progres Tersimpan',
    caption: 'Bisa lanjut kapan saja dari materi terakhir.',
  },
]

/** 3 kartu putih yang menumpang setengah di batas bawah hero. */
export default function FeatureCards() {
  return (
    <Container className="relative z-10 -mt-16 grid gap-4 sm:-mt-20 sm:grid-cols-3">
      {FEATURES.map(({ icon: Icon, title, caption }) => (
        <div
          key={title}
          className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 shadow-[0_10px_30px_-12px_rgba(30,41,59,0.25)]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft text-soft-ink">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-snug text-ink-muted">
              {caption}
            </p>
          </div>
        </div>
      ))}
    </Container>
  )
}
