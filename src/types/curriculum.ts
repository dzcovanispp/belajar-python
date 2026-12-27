/** Satu baris kode beserta penjelasan singkat (1 kalimat). */
export interface CodeLine {
  code: string
  note: string
}

/** Satu bagian kode dan tugasnya, misal `print(...)` atau `if`. */
export interface CodePart {
  /** Potongan kode / nama fungsi / bagian yang dibahas. */
  part: string
  /** Tugasnya apa, 1 kalimat pendek. */
  role: string
}

/**
 * Satu contoh kode lengkap yang siap disalin ke editor.
 * Judul menjawab "kode ini untuk apa", `codeLines` menjawab "baris ini untuk apa".
 */
export interface CodeExample {
  /** Kode ini untuk apa, 1 kalimat. */
  title: string
  /** Baris kode + catatan per baris. */
  codeLines: CodeLine[]
  /** Teks yang tampil di layar kalau program dijalankan. */
  output?: string
}

/**
 * Tugas praktik untuk dikerjakan di editor sendiri (bukan di dalam web).
 * Tidak ada jawaban otomatis di sini.
 */
export interface PracticeTask {
  title: string
  /** Perintah utama, 1–2 kalimat. */
  goal: string
  /** Langkah pengerjaan, urut dari atas ke bawah. */
  steps: string[]
  /** Hasil yang seharusnya tampil kalau programnya benar. */
  expect?: string
  /** Tantangan tambahan kalau sudah berhasil (opsional). */
  extra?: string
}

/** Isi lengkap satu materi (bagian yang boleh kosong saat belum ditulis). */
export interface LessonContent {
  /** Inti materi, maksimal 2 kalimat. */
  summary?: string
  /** Kata kunci tambahan untuk pencarian cepat. */
  keywords?: string[]
  /** Bedah bagian kode: ini untuk apa, itu untuk apa. */
  parts?: CodePart[]
  /** Contoh kode lengkap (minimal 1). */
  examples?: CodeExample[]
  /** Tugas praktik di editor sendiri. */
  practice?: PracticeTask[]
  /** Jebakan umum, maksimal 3 poin. */
  cautions?: string[]
}

/** Kerangka satu materi: identitas + isi (boleh belum ada). */
export interface Lesson extends LessonContent {
  /** Contoh: "1.2" */
  id: string
  /** Alamat di URL, contoh: "1-2-program-pertama-print" */
  slug: string
  title: string
}

/** Bahan satu bagian yang ditulis di sectionXX.ts (satu file = satu bagian). */
export interface SectionModule {
  /** Nomor bagian, contoh: 1 */
  id: number
  title: string
  /** Satu kalimat ringkas isi bagian. */
  summary: string
  /** Daftar materi bagian ini. */
  lessons: Array<Pick<Lesson, 'id' | 'slug' | 'title' | 'keywords'>>
  /** Isi lengkap tiap materi, dikunci dengan id materi. */
  content: Record<string, LessonContent | undefined>
}

export interface Section {
  /** 1 sampai 8 */
  id: number
  title: string
  /** Satu kalimat ringkas isi bagian. */
  summary: string
  lessons: Lesson[]
}

/** Progres belajar yang disimpan di localStorage. */
export interface ProgressState {
  /** Daftar id materi yang sudah selesai. */
  completed: string[]
  /** Materi terakhir yang dibuka. */
  lastLessonId: string | null
}
