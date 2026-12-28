import { useEffect, useMemo, useState } from 'react'
import { highlightPerLine } from '../../lib/highlight'
import { useMediaQuery } from '../../hooks/useMediaQuery'

interface PreviewLine {
  code: string
  note: string
}

interface PreviewTab {
  id: string
  label: string
  lines: PreviewLine[]
  /** Output asli program saat dijalankan dengan python3. */
  output: string[]
}

/** Contoh kode pendek + arti tiap barisnya (bahasa sesederhana materi). */
const TABS: PreviewTab[] = [
  {
    id: 'output',
    label: 'Output',
    lines: [
      {
        code: '# Program Python pertama',
        note: 'Tulisan setelah # cuma catatan, tidak dijalankan.',
      },
      {
        code: 'print("Halo, dunia!")',
        note: 'print() menampilkan tulisan ke layar.',
      },
      {
        code: 'nama = "Budi"',
        note: 'nama adalah variabel (kotak penyimpan) berisi teks.',
      },
      {
        code: 'print("Hai,", nama)',
        note: 'Isi variabel nama diambil lalu ikut dicetak.',
      },
    ],
    output: ['Halo, dunia!', 'Hai, Budi'],
  },
  {
    id: 'loop',
    label: 'Loop',
    lines: [
      {
        code: '# Ulangi 3 kali',
        note: 'Komentar ini menjelaskan maksud kode di bawahnya.',
      },
      {
        code: 'for i in range(1, 4):',
        note: 'for mengulang perintah; i berjalan dari 1 sampai 3.',
      },
      {
        code: '    print("Putaran", i)',
        note: 'Isi loop ditulis 4 spasi lebih masuk dari for.',
      },
      {
        code: 'print("Selesai")',
        note: 'Setelah loop usai, baris ini jalan sekali saja.',
      },
    ],
    output: ['Putaran 1', 'Putaran 2', 'Putaran 3', 'Selesai'],
  },
  {
    id: 'fungsi',
    label: 'Fungsi',
    lines: [
      {
        code: 'def sapa(nama):',
        note: 'def membuat fungsi (perintah yang dikemas) bernama sapa.',
      },
      {
        code: '    print("Halo,", nama)',
        note: 'Isi fungsi: mencetak sapaan sesuai nama.',
      },
      {
        code: 'sapa("Budi")',
        note: 'Memanggil fungsi sapa supaya benar-benar jalan.',
      },
    ],
    output: ['Halo, Budi'],
  },
]

const ROTATE_MS = 2500
const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Mini editor Python di hero: 3 tab contoh, sorotan baris yang berjalan sendiri
 * tiap ~2,5 detik (berhenti saat kursor diarahkan atau baris diklik).
 */
export default function HeroCodePreview() {
  const reduceMotion = useMediaQuery(REDUCE_MOTION_QUERY)
  const [tabId, setTabId] = useState(TABS[0].id)
  const [activeLine, setActiveLine] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [locked, setLocked] = useState(false)

  const tab = TABS.find((item) => item.id === tabId) ?? TABS[0]
  const rendered = useMemo(
    () => highlightPerLine(tab.lines.map((line) => line.code).join('\n')),
    [tab],
  )

  // Sorotan berpindah sendiri selama tidak di-hover, tidak difokus, dan tidak diklik.
  useEffect(() => {
    if (reduceMotion || hovered || focused || locked) return
    if (tab.lines.length < 2) return
    const timer = window.setInterval(() => {
      setActiveLine((index) => (index + 1) % tab.lines.length)
    }, ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [reduceMotion, hovered, focused, locked, tab])

  const pickTab = (id: string) => {
    setTabId(id)
    setActiveLine(0)
    setLocked(false)
  }

  const note = tab.lines[activeLine]?.note ?? ''

  return (
    <div className="relative">
      {/* Jejak PCB tipis di belakang kartu (statis, tanpa animasi; kartu menutupi bagian tengah) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 300"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(100%+44px)] w-[calc(100%+36px)] -translate-x-1/2 -translate-y-1/2 select-none sm:h-[calc(100%+64px)] sm:w-[calc(100%+64px)]"
      >
        {/* 4 jalur putih transparan, sudut siku 45/90 derajat */}
        <g
          fill="none"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path vectorEffect="non-scaling-stroke" d="M84 76 H34 L10 52 V20" />
          <path vectorEffect="non-scaling-stroke" d="M92 210 H40 L10 240 V268" />
          <path vectorEffect="non-scaling-stroke" d="M380 66 H424 L448 42 V14" />
          <path vectorEffect="non-scaling-stroke" d="M300 244 V294 H268" />
        </g>

        {/* 2 jalur kuning (aksen yang sama dengan tombol hero) */}
        <g
          fill="none"
          stroke="#FFD966"
          strokeOpacity="0.40"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path vectorEffect="non-scaling-stroke" d="M100 142 H46 L10 106 V84" />
          <path vectorEffect="non-scaling-stroke" d="M366 150 H420 L452 118 V96" />
        </g>

        {/* Titik solder di ujung jalur */}
        <g stroke="none">
          <circle cx="10" cy="20" r="2.4" fill="rgba(255,255,255,0.55)" />
          <circle cx="10" cy="268" r="2.4" fill="rgba(255,255,255,0.55)" />
          <circle cx="268" cy="294" r="2.4" fill="rgba(255,255,255,0.55)" />
          <circle cx="10" cy="84" r="2.4" fill="#FFD966" fillOpacity="0.65" />
        </g>

        {/* 2 via ring (lingkaran stroke, tanpa fill) */}
        <g fill="none" strokeWidth="1.1">
          <circle cx="448" cy="14" r="3" stroke="rgba(255,255,255,0.55)" />
          <circle cx="452" cy="96" r="3" stroke="#FFD966" strokeOpacity="0.65" />
        </g>
      </svg>

      <div
        className="overflow-hidden rounded-2xl border border-white/15 bg-code shadow-[0_24px_50px_-24px_rgba(15,23,42,0.85)]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false)
          setLocked(false)
        }}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setFocused(false)
        }}
      >
        {/* Bar judul + tab */}
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </span>
          <div
            role="tablist"
            aria-label="Contoh kode Python"
            className="ml-auto flex gap-1"
          >
            {TABS.map((item) => {
              const selected = item.id === tab.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => pickTab(item.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-white ${
                    selected
                      ? 'bg-accent text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Baris kode yang bisa diklik */}
        <div
          role="tabpanel"
          aria-label={`Contoh kode ${tab.label}`}
          className="min-h-[8.5rem] overflow-x-auto px-2 py-2 font-mono text-[12.5px] leading-6 scroll-soft"
        >
          {tab.lines.map((_line, index) => {
            const isActive = index === activeLine
            return (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveLine(index)
                  setLocked(true)
                }}
                aria-pressed={isActive}
                className={`flex w-full items-baseline gap-2 rounded-lg px-1.5 py-0.5 text-left transition-colors focus-visible:outline-white ${
                  isActive ? 'bg-hero-to/35' : 'hover:bg-white/[0.06]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-3 shrink-0 select-none text-right text-[10px] tabular-nums ${
                    isActive ? 'text-soft' : 'text-white/50'
                  }`}
                >
                  {index + 1}
                </span>
                <code className="whitespace-pre text-white/90">
                  {(rendered[index] ?? []).map((segment, i) => (
                    <span key={i} className={segment.className}>
                      {segment.text}
                    </span>
                  ))}
                </code>
              </button>
            )
          })}
        </div>

        {/* Catatan 1 baris untuk baris yang disorot */}
        <div className="flex min-h-10 items-center gap-2 border-t border-white/10 px-3 py-1.5 text-xs leading-snug text-soft">
          <span className="shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
            baris {activeLine + 1}
          </span>
          <span>{note}</span>
        </div>

        {/* Bar output terminal: semua tab ditumpuk di sel grid yang sama
            supaya tinggi kartu tidak loncat saat pindah tab. */}
        <div className="grid border-t border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11.5px] leading-[1.45] text-soft">
          {TABS.map((item) => {
            const active = item.id === tab.id
            return (
              <div
                key={item.id}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 transition-opacity duration-200 ease-out ${
                  active ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                {item.output.map((line, index) => (
                  <div key={index} className="flex gap-1.5 whitespace-pre">
                    <span
                      aria-hidden="true"
                      className="w-2 shrink-0 text-cream"
                    >
                      {index === 0 ? '>' : ''}
                    </span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
