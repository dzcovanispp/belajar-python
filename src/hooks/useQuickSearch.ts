import { useSyncExternalStore } from 'react'

/**
 * Status buka/tutup modal Cari Cepat, disimpan di satu tempat.
 * Dipakai tombol di Hero Beranda dan modal QuickSearch (yang dipasang di App),
 * jadi tidak perlu saling mengirim props antar komponen.
 */
let open = false
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export const quickSearch = {
  open() {
    if (open) return
    open = true
    emit()
  },
  close() {
    if (!open) return
    open = false
    emit()
  },
  toggle() {
    open = !open
    emit()
  },
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useQuickSearchOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => open,
    () => open,
  )
}
