/**
 * Semua alamat halaman dikumpulkan di satu tempat.
 * Jadi kalau rute berubah, cukup edit di sini, tidak perlu cari string di banyak file.
 */
export const routes = {
  home: '/',
  ringkasan: '/ringkasan',
  /** Anchor peta bagian di Beranda. */
  petaBagian: '/#peta-bagian',
  /** Id elemen peta bagian (dipakai untuk scroll ke anchor). */
  petaAnchorId: 'peta-bagian',
  /** Alamat materi, contoh: /materi/1-1-apa-itu-python-interpreter */
  materi: (slug: string) => `/materi/${slug}`,
  /** Pola rute untuk React Router. */
  patterns: {
    materi: '/materi/:slug',
    ringkasan: '/ringkasan',
  },
} as const
