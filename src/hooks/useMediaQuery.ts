import { useEffect, useState } from 'react'

/** Batas layar lebar (desktop): dipakai untuk bedakan panel samping vs laci HP. */
export const WIDE_SCREEN_QUERY = '(min-width: 1024px)'

/**
 * Pantau media query dan ikut berubah saat jendela diubah ukurannya.
 * Menggantikan pengecekan `window.matchMedia` yang ditulis ulang di banyak tempat.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}
