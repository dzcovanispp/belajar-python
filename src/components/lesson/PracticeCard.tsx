import { ListChecks, Terminal } from 'lucide-react'
import type { PracticeTask } from '../../types/curriculum'

/**
 * Kartu satu tugas praktik. Tugas dikerjakan pengguna di editor sendiri,
 * jadi tidak ada kotak jawaban atau tombol cek di sini.
 */
export default function PracticeCard({
  task,
  index,
}: {
  task: PracticeTask
  index: number
}) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_-14px_rgba(37,48,42,0.28)]">
      <h3 className="flex items-start gap-2.5 text-base font-semibold text-ink">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-soft text-xs font-bold text-soft-ink">
          {index + 1}
        </span>
        {task.title}
      </h3>

      <p className="mt-2 text-[15px] leading-relaxed text-ink">{task.goal}</p>

      {task.steps.length > 0 && (
        <ol className="mt-3 space-y-1.5">
          {task.steps.map((step, i) => (
            <li
              key={i}
              className="flex gap-2 text-sm leading-relaxed text-ink-muted"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft text-[11px] font-semibold text-soft-ink">
                {i + 1}
              </span>
              <span className="min-w-0">{step}</span>
            </li>
          ))}
        </ol>
      )}

      {task.expect && (
        <div className="mt-4 rounded-xl border border-line bg-page p-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-soft-ink">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            Kalau benar, layar menampilkan
          </p>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink scroll-soft">
            {task.expect}
          </pre>
        </div>
      )}

      {task.extra && (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-soft px-3 py-2 text-sm leading-relaxed text-soft-ink">
          <ListChecks className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="min-w-0">
            <span className="font-semibold">Sudah berhasil? Coba lagi: </span>
            {task.extra}
          </span>
        </p>
      )}
    </article>
  )
}
