import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 1: Kenalan & Program Pertama.
 * Alur tiap materi: inti singkat -> bedah bagian kode -> contoh lengkap -> tugas praktik.
 * Tugas praktik dikerjakan di editor sendiri, jadi tidak ada jawaban tertulis.
 */
const content: Record<string, LessonContent> = {
  '1.1': {
    summary:
      'Python adalah bahasa pemrograman untuk memberi perintah ke komputer. Kode Python dijalankan baris demi baris oleh program bernama interpreter.',
    keywords: ['python', 'interpreter', 'bahasa pemrograman', 'python3'],
    parts: [
      {
        part: 'python3',
        role: 'Nama interpreter, yaitu program yang membaca dan menjalankan file Python.',
      },
      {
        part: 'halo.py',
        role: 'File tempat kode Python disimpan; semua file Python berakhiran .py.',
      },
      {
        part: 'print("...")',
        role: 'Perintah untuk menampilkan teks ke layar; dibahas lengkap di materi 1.2.',
      },
    ],
    examples: [
      {
        title: 'File Python pertama: satu file berisi satu baris perintah.',
        codeLines: [
          {
            code: '# file: halo.py',
            note: 'Simpan kode di file bernama halo.py; akhiran .py menandai file Python.',
          },
          {
            code: 'print("Halo dari Python")',
            note: 'Interpreter menjalankan baris ini lalu menampilkan teksnya ke layar.',
          },
        ],
        output: 'Halo dari Python',
      },
    ],
    practice: [
      {
        title: 'Jalankan file Python pertamamu',
        goal: 'Bikin file halo.py berisi satu baris perintah, lalu jalankan sampai tulisannya muncul di layar.',
        steps: [
          'Buat file baru bernama halo.py di editor kode kamu.',
          'Salin baris print("Halo dari Python") ke dalam file itu, lalu simpan.',
          'Buka terminal di folder yang sama, lalu ketik: python3 halo.py',
          'Di Windows, perintahnya biasanya: python halo.py',
        ],
        expect: 'Halo dari Python',
        extra:
          'ganti teks di dalam tanda kutip jadi nama kamu, simpan, lalu jalankan lagi.',
      },
    ],
    cautions: [
      'Kode harus disimpan di file berakhiran .py supaya bisa dibaca oleh Python.',
      'Tulisan di layar baru muncul setelah file dijalankan lewat terminal, bukan saat diketik di editor.',
    ],
  },

  '1.2': {
    summary:
      'Perintah print() menampilkan tulisan ke layar. Teksnya ditulis di dalam tanda kutip, lalu kurungnya ditutup.',
    keywords: ['print', 'output', 'teks', 'string', 'kutip'],
    parts: [
      {
        part: 'print(...)',
        role: 'Perintah untuk menampilkan isi kurung ke layar.',
      },
      {
        part: '"..."',
        role: 'Tanda kutip membungkus teks; yang tampil hanya tulisan di dalamnya.',
      },
      {
        part: 'print() kedua',
        role: 'Tiap print() mencetak satu baris baru di bawah baris sebelumnya.',
      },
    ],
    examples: [
      {
        title: 'Menampilkan tiga baris teks ke layar.',
        codeLines: [
          {
            code: 'print("Selamat datang")',
            note: 'Cetak teks di dalam kurung ke layar.',
          },
          {
            code: 'print("Saya sedang belajar Python")',
            note: 'print() kedua mencetak di baris berikutnya.',
          },
          {
            code: "print('Kutip tunggal juga bisa')",
            note: 'Teks bisa dibungkus kutip tunggal; hasilnya sama.',
          },
        ],
        output: 'Selamat datang\nSaya sedang belajar Python\nKutip tunggal juga bisa',
      },
    ],
    practice: [
      {
        title: 'Kartu nama tiga baris',
        goal: 'Bikin program yang menampilkan nama, kelas, dan hobi kamu di tiga baris berbeda.',
        steps: [
          'Buat file baru bernama kartu.py.',
          'Tulis tiga perintah print(), satu untuk tiap baris.',
          'Baris pertama nama, baris kedua kelas, baris ketiga hobi.',
          'Jalankan dengan python3 kartu.py, lalu cek jumlah barisnya.',
        ],
        expect: 'Budi\nXII RPL 1\nMain gitar',
        extra:
          'tambah satu baris lagi berisi cita-citamu, lalu jalankan ulang filenya.',
      },
    ],
    cautions: [
      'Teks wajib ada di dalam tanda kutip; tanpa itu Python mengira itu nama variabel dan muncul NameError.',
      'Kurung buka dan kurung tutup harus berpasangan; lupa satu kurung bikin SyntaxError.',
    ],
  },

  '1.3': {
    summary:
      'Komentar adalah catatan untuk manusia yang diabaikan oleh Python. Tulis tanda # lalu penjelasanmu di belakangnya.',
    keywords: ['komentar', 'comment', 'catatan', '#'],
    parts: [
      {
        part: '#',
        role: 'Membuat semua tulisan setelahnya di baris itu jadi komentar.',
      },
      {
        part: 'print("Halo")  # catatan',
        role: 'Perintah di kiri # tetap jalan; komentar di kanannya diabaikan.',
      },
      {
        part: '# baris komentar',
        role: 'Baris yang isinya cuma komentar tidak menjalankan apa pun.',
      },
    ],
    examples: [
      {
        title: 'Menambah catatan di kode tanpa mengubah hasilnya.',
        codeLines: [
          {
            code: '# Program kartu nama',
            note: 'Baris komentar: tidak dijalankan oleh Python.',
          },
          {
            code: 'print("Halo")',
            note: 'Baris perintah yang benar-benar dijalankan.',
          },
          {
            code: 'print("Umur: 17")  # catatan di ujung',
            note: 'Komentar di ujung baris diabaikan; print tetap jalan.',
          },
        ],
        output: 'Halo\nUmur: 17',
      },
    ],
    practice: [
      {
        title: 'Beri catatan pada program sendiri',
        goal: 'Ambil program kartu nama dari materi 1.2, lalu tambahkan komentar di atas tiap baris perintah.',
        steps: [
          'Buka file kartu.py yang tadi kamu buat.',
          'Tambahkan satu baris komentar # di atas setiap print(), isinya penjelasan singkat.',
          'Tambahkan satu komentar lagi di paling atas file berisi nama kamu.',
          'Jalankan ulang; hasilnya harus sama persis seperti sebelumnya.',
        ],
        expect: 'Budi\nXII RPL 1\nMain gitar',
        extra:
          'tulis komentar yang isinya kode, misal # print("salah"), lalu buktikan baris itu tidak ikut tercetak.',
      },
    ],
    cautions: [
      'Semua tulisan setelah # di baris itu ikut dianggap komentar, termasuk kode yang mau dijalankan.',
      'Tulisan di dalam tanda kutip tetap dicetak walau ada tanda # di dalamnya.',
    ],
  },

  '1.4': {
    summary:
      'Python memakai empat spasi di awal baris untuk menandai baris yang masuk ke dalam blok perintah. Spasi yang salah bikin muncul IndentationError dan program berhenti.',
    keywords: [
      'indentasi',
      'indentationerror',
      'syntaxerror',
      'error',
      'spasi',
      '4 spasi',
    ],
    parts: [
      {
        part: 'if 80 >= 70:',
        role: 'Pembuka blok; barisnya wajib diakhiri titik dua (if dan >= dibahas di Bagian 3).',
      },
      {
        part: '    print("Lulus")',
        role: 'Baris blok digeser tepat 4 spasi dari kiri supaya ikut perintah di atasnya.',
      },
      {
        part: 'SyntaxError',
        role: 'Pesan error karena ada aturan tulis Python yang salah, misal lupa titik dua.',
      },
      {
        part: 'IndentationError',
        role: 'Pesan error karena spasi di awal baris tidak 4 atau tidak sejajar.',
      },
    ],
    examples: [
      {
        title: 'Blok if dengan spasi 4 di baris dalamnya.',
        codeLines: [
          {
            code: 'if 80 >= 70:',
            note: 'Buka blok; titik dua di ujung menandai bloknya dimulai.',
          },
          {
            code: '    print("Lulus")',
            note: 'Digeser 4 spasi, jadi baris ini masuk ke dalam blok if.',
          },
          {
            code: 'print("Selesai")',
            note: 'Tidak digeser, jadi selalu dijalankan setelah blok.',
          },
        ],
        output: 'Lulus\nSelesai',
      },
    ],
    practice: [
      {
        title: 'Rusak lalu perbaiki indentasi',
        goal: 'Sengaja bikin error spasi, baca pesannya, lalu perbaiki sampai program jalan lagi.',
        steps: [
          'Salin contoh kode di atas ke file bernama coba_indentasi.py.',
          'Hapus 4 spasi di depan baris print("Lulus"), simpan, lalu jalankan.',
          'Baca pesan yang muncul; perhatikan nama errornya dan nomor barisnya.',
          'Kembalikan spasi di depan baris itu, simpan, lalu jalankan lagi.',
        ],
        expect: 'Lulus\nSelesai',
        extra:
          'ganti titik dua di akhir baris if jadi titik biasa, jalankan, lalu baca nama error yang muncul.',
      },
    ],
    cautions: [
      'Selalu pakai 4 spasi untuk baris di dalam blok; jangan campur tab dan spasi.',
      'Baris pembuka blok seperti if wajib diakhiri titik dua (:).',
    ],
  },
}

/** Bagian 1: Kenalan & Program Pertama. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 1,
  title: 'Kenalan & Program Pertama',
  summary: 'Mengerti cara kerja Python dan bisa menampilkan tulisan di layar.',
  lessons: [
    {
      id: '1.1',
      slug: '1-1-apa-itu-python-dan-interpreter',
      title: 'Apa itu Python & Interpreter?',
      keywords: ['python', 'interpreter'],
    },
    {
      id: '1.2',
      slug: '1-2-program-pertama-print',
      title: 'Program Pertama: print()',
      keywords: ['print', 'output', 'teks'],
    },
    {
      id: '1.3',
      slug: '1-3-komentar',
      title: 'Menulis Catatan di Kode (Komentar #)',
      keywords: ['komentar', 'comment'],
    },
    {
      id: '1.4',
      slug: '1-4-indentasi-dan-syntaxerror',
      title: 'Spasi Penting & Pesan Error Pertama',
      keywords: ['indentasi', 'syntaxerror', 'error'],
    },
  ],
  content,
}
