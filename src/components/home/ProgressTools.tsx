import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { progressStore, useProgress } from '../../hooks/useProgress'

/** Tombol reset progres di Beranda. Progres cuma tersimpan di browser ini. */
export default function ProgressTools() {
  const [message, setMessage] = useState<string | null>(null)
  const { hasProgress } = useProgress()

  const resetProgress = () => {
    const sure = window.confirm(
      'Reset semua progres belajar? Materi yang sudah selesai akan hilang.',
    )
    if (!sure) return
    progressStore.reset()
    setMessage('Progres sudah dikosongkan.')
  }

  return (
    <section
      aria-label="Reset progres"
      className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2"
    >
      <button
        type="button"
        onClick={resetProgress}
        disabled={!hasProgress}
        className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-muted transition-colors hover:border-warn-ink/40 hover:bg-warn-soft hover:text-warn-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset Progres
      </button>
      <p className="text-xs text-ink-muted">
        Progres cuma tersimpan di browser ini.
      </p>
      {message && (
        <p
          role="status"
          className="inline-flex items-center gap-1.5 text-xs text-soft-ink"
        >
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          {message}
        </p>
      )}
    </section>
  )
}
