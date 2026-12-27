import { useEffect } from 'react'
import { APP } from '../config'

/** Judul tab browser: judul halaman + nama situs. Tanpa argumen = judul situs saja. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${APP.title}` : APP.title
  }, [title])
}
