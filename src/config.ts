/** Tautan keluar ke portal belajar utama (semua materi belajar IT). */
export const PORTAL = {
  url: 'https://belajar-it.vercel.app/',
  /** Nama di breadcrumb kiri Navbar. */
  crumb: 'Belajar IT',
  /** Nama panjang portal (dipakai sebagai label cadangan). */
  label: 'Portal IT',
} as const

/** Situs kursus lain di ekosistem yang sama. */
export const CPP = {
  url: 'https://belajar-cpp-woad.vercel.app/',
  label: 'Belajar C++',
  /** Salinan logo dari proyek belajar_c++/public/logo-256.png. */
  logo: '/logo-cpp.png',
} as const

/** Identitas situs dipakai di beberapa tempat (Navbar, hero, dsb). */
export const APP = {
  name: 'Belajar Python',
  /** Judul utama di hero Beranda. */
  title: 'Belajar Python dari Nol',
  /** Nama pendek di Course Switcher Navbar. */
  shortName: 'Python',
  /** Logo ada di public/logo.png (turunan dari logo.jpeg, latar sudah transparan). */
  logo: '/logo.png',
} as const
