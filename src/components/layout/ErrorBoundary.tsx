import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { routes } from '../../routes'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

/**
 * Jaring pengaman terakhir: kalau ada komponen yang error saat tampil,
 * halaman tidak jadi putih kosong. Pengguna dapat pesan singkat dan tombol muat ulang.
 */
export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Halaman gagal ditampilkan:', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div
        role="alert"
        className="flex min-h-screen items-center justify-center bg-page px-4"
      >
        <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 text-center shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)]">
          <h1 className="text-xl font-bold text-ink">Ada yang tidak beres</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Halaman ini gagal ditampilkan. Coba muat ulang; progres belajarmu
            tetap tersimpan di browser ini.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Muat Ulang
            </button>
            <a
              href={routes.home}
              className="inline-flex items-center rounded-xl bg-soft px-4 py-2.5 text-sm font-semibold text-soft-ink transition-colors hover:bg-soft/70"
            >
              Kembali ke Beranda
            </a>
          </div>
        </div>
      </div>
    )
  }
}
