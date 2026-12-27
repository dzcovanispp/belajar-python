/** Tautan keluar ke portal belajar utama (semua materi belajar IT). */
export const PORTAL = {
  url: 'https://belajar-it.vercel.app/',
  label: 'Portal IT',
} as const

/** Identitas situs dipakai di beberapa tempat (Navbar, hero, dsb). */
export const APP = {
  name: 'Belajar Python',
  /** Judul utama di hero Beranda. */
  title: 'Belajar Python dari Nol',
  /** Logo ada di public/logo.png (turunan dari logo.jpeg, latar sudah transparan). */
  logo: '/logo.png',
} as const
