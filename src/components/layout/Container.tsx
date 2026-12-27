import type { ReactNode } from 'react'

/**
 * Pembungkus lebar konten. Dipakai Navbar, hero, Beranda, materi, dan ringkasan
 * supaya semuanya memakai lebar penuh layar dengan jarak tepi yang sama.
 * Tidak ada batas max-w, jadi di layar laptop/lebar tidak ada ruang kosong di kiri-kanan.
 */
export default function Container({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div id={id} className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 ${className}`}>
      {children}
    </div>
  )
}
