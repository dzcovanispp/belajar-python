import type { Lesson, Section, SectionModule } from '../../types/curriculum'

/**
 * Semua bagian didaftarkan otomatis dari file `sectionXX.ts`.
 * Menambah bagian baru cukup: buat `section09.ts` yang mengekspor `SectionModule`.
 * Tidak ada daftar manual di sini, jadi tidak ada dua tempat yang harus sinkron.
 */
const modules = import.meta.glob<SectionModule>('./section*.ts', {
  eager: true,
  import: 'section',
})

/** Urutkan modul bagian berdasarkan nomornya (1 → 8). */
const sectionModules = Object.values(modules).sort((a, b) => a.id - b.id)

function mergeKeywords(
  metaKeywords: string[] | undefined,
  contentKeywords: string[] | undefined,
): string[] {
  return [...new Set([...(metaKeywords ?? []), ...(contentKeywords ?? [])])]
}

/**
 * Peta bagian belajar: kerangka (judul, ringkasan, daftar materi) + isi lengkap.
 * Isi tiap materi tersimpan di file bagiannya masing-masing.
 */
export const sections: Section[] = sectionModules.map((section) => ({
  id: section.id,
  title: section.title,
  summary: section.summary,
  lessons: section.lessons.map((lesson) => {
    const content = section.content[lesson.id] ?? {}
    const merged: Lesson = {
      ...content,
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
      keywords: mergeKeywords(lesson.keywords, content.keywords),
    }
    return merged
  }),
}))

/** Semua materi dalam urutan belajar (1.1 → 8.5). */
export const allLessons = sections.flatMap((section) =>
  section.lessons.map((lesson) => ({
    ...lesson,
    sectionId: section.id,
    sectionTitle: section.title,
  })),
)

export type CatalogLesson = (typeof allLessons)[number]

export const totalLessons = allLessons.length

/** Jumlah bagian di katalog (dipakai label "N Bagian Bertahap" di Beranda). */
export const totalSections = sections.length

/** Hitung materi selesai yang benar-benar ada di katalog (id asing diabaikan). */
export function countCompletedLessons(completed: string[]): number {
  const done = new Set(completed)
  return allLessons.filter((lesson) => done.has(lesson.id)).length
}

export function findLessonBySlug(slug: string): CatalogLesson | undefined {
  return allLessons.find((lesson) => lesson.slug === slug)
}

export function findSectionByLessonId(lessonId: string): Section | undefined {
  return sections.find((section) =>
    section.lessons.some((lesson) => lesson.id === lessonId),
  )
}

/**
 * Materi sebelum & sesudah berdasarkan urutan katalog.
 * Dipakai navigasi bawah di halaman materi, jadi tidak ada hitung index di komponen.
 */
export function lessonNeighbors(lessonId: string): {
  prev?: CatalogLesson
  next?: CatalogLesson
} {
  const index = allLessons.findIndex((lesson) => lesson.id === lessonId)
  if (index < 0) return {}
  return {
    prev: index > 0 ? allLessons[index - 1] : undefined,
    next: index < allLessons.length - 1 ? allLessons[index + 1] : undefined,
  }
}

/** Langkah lanjutan: materi pertama yang belum selesai. */
export function firstUnfinishedLesson(completed: string[]): CatalogLesson {
  return (
    allLessons.find((lesson) => !completed.includes(lesson.id)) ?? allLessons[0]
  )
}

/** Semua materi sudah selesai? */
export function isCourseComplete(completed: string[]): boolean {
  return allLessons.every((lesson) => completed.includes(lesson.id))
}

/**
 * Materi yang akan dibuka tombol "Lanjut Belajar":
 * materi terakhir yang dibuka kalau belum selesai, kalau tidak materi pertama yang
 * belum selesai; kalau semua sudah selesai, mulai lagi dari materi pertama.
 */
export function resumeLesson(
  completed: string[],
  lastLessonId: string | null,
): CatalogLesson {
  const last = lastLessonId
    ? allLessons.find((lesson) => lesson.id === lastLessonId)
    : undefined
  if (last && !completed.includes(last.id)) return last
  return firstUnfinishedLesson(completed)
}
