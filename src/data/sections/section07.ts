import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 7: Teks, File & Error.
 * Alur tiap materi: inti singkat -> bedah bagian kode -> contoh lengkap -> tugas praktik.
 */
const content: Record<string, LessonContent> = {
  '7.1': {
    summary:
      'Teks (str) punya banyak perintah siap pakai untuk diolah. Ada untuk mengubah huruf besar-kecil, memotong, menyambung, dan membersihkan spasi.',
    keywords: ['string', 'upper', 'split', 'join', 'strip', 'replace', 'teks'],
    parts: [
      {
        part: 'teks.upper()',
        role: 'Mengubah semua huruf jadi kapital; huruf kecil memakai lower().',
      },
      {
        part: 'teks.strip()',
        role: 'Membuang spasi berlebih di awal dan akhir teks.',
      },
      {
        part: 'teks.split()',
        role: 'Memotong teks jadi list kata; pemotongnya spasi kalau kurungnya kosong.',
      },
      {
        part: '"-".join(kata)',
        role: 'Menyambung isi list jadi satu teks dengan pemisah "-".',
      },
      {
        part: 'teks.replace("A", "B")',
        role: 'Mengganti bagian teks A jadi B.',
      },
    ],
    examples: [
      {
        title: 'Mengolah satu kalimat: bersihkan spasi, ubah huruf, potong, dan sambung.',
        codeLines: [
          {
            code: 'teks = "  Halo Python  "',
            note: 'Teks dengan spasi berlebih di awal dan akhir.',
          },
          {
            code: 'bersih = teks.strip()',
            note: 'Buang spasi di awal dan akhir; hasilnya "Halo Python".',
          },
          {
            code: 'print(bersih)',
            note: 'Tampilkan teks yang sudah bersih.',
          },
          {
            code: 'print(bersih.upper())',
            note: 'Ubah semua huruf jadi kapital.',
          },
          {
            code: 'kata = "satu dua tiga".split()',
            note: 'Potong jadi list kata: ["satu", "dua", "tiga"].',
          },
          {
            code: 'print(kata)',
            note: 'Tampilkan list hasil potongan.',
          },
          {
            code: 'print("-".join(kata))',
            note: 'Sambung lagi jadi satu teks dengan pemisah "-".',
          },
          {
            code: 'print(bersih.replace("Python", "Dunia"))',
            note: 'Ganti kata Python jadi Dunia.',
          },
        ],
        output:
          'Halo Python\nHALO PYTHON\n[\'satu\', \'dua\', \'tiga\']\nsatu-dua-tiga\nHalo Dunia',
      },
    ],
    practice: [
      {
        title: 'Bersihkan dan potong kalimat',
        goal: 'Bikin program yang membersihkan spasi, mengubah ke huruf kapital, lalu memotong kalimat jadi kata.',
        steps: [
          'Buat file baru bernama olah_teks.py.',
          'Buat kalimat = "  belajar python  ".',
          'Simpan hasil kalimat.strip().upper() ke variabel bersih, lalu print(bersih).',
          'Potong dengan bersih.lower().split(), simpan ke kata, lalu tampilkan kata dan len(kata).',
        ],
        expect: "BELAJAR PYTHON\n['belajar', 'python']\n2",
        extra:
          'sambung lagi list kata dengan " | ".join(kata), lalu tampilkan hasilnya.',
      },
    ],
    cautions: [
      'upper(), strip(), split(), dan replace() menghasilkan teks baru; teks aslinya tidak ikut berubah.',
      'join() dipanggil dari teks pemisahnya, bukan dari list: "-".join(kata), bukan kata.join("-").',
    ],
  },

  '7.2': {
    summary:
      'Perintah open() membuka file supaya bisa dibaca atau ditulis. Cara paling aman memakai with supaya file otomatis ditutup setelah selesai.',
    keywords: ['file', 'open', 'with', 'baca', 'tulis'],
    parts: [
      {
        part: 'with open("catatan.txt", "w") as f:',
        role: 'Buka file untuk ditulis ("w"); kalau file belum ada, dibuat baru.',
      },
      {
        part: '    f.write("...")',
        role: 'Menulis teks ke dalam file yang sedang terbuka.',
      },
      {
        part: 'with open("catatan.txt", "r") as f:',
        role: 'Buka file untuk dibaca ("r"); file harus sudah ada.',
      },
      {
        part: '    isi = f.read()',
        role: 'Membaca seluruh isi file jadi satu teks.',
      },
    ],
    examples: [
      {
        title: 'Menulis catatan ke file lalu membacanya kembali.',
        codeLines: [
          {
            code: 'with open("catatan.txt", "w") as f:',
            note: 'Buka catatan.txt untuk ditulis; file langsung ditutup otomatis setelah blok ini.',
          },
          {
            code: '    f.write("Belajar Python\\n")',
            note: 'Tulis satu baris teks ke file; \\n artinya pindah baris.',
          },
          {
            code: 'with open("catatan.txt", "r") as f:',
            note: 'Buka file yang sama untuk dibaca.',
          },
          {
            code: '    isi = f.read()',
            note: 'Baca semua isi file ke variabel isi.',
          },
          {
            code: 'print(isi.strip())',
            note: 'Tampilkan isinya; strip() membuang baris kosong di ujung.',
          },
        ],
        output: 'Belajar Python',
      },
    ],
    practice: [
      {
        title: 'Tulis lalu baca daftar tugas',
        goal: 'Bikin program yang menulis dua baris ke file, lalu membacanya kembali dan menampilkannya.',
        steps: [
          'Buat file baru bernama simpan_baca.py (kode ini yang nanti jalan).',
          'Tulis dua baris ke "tugas.txt" memakai with open("tugas.txt", "w") as f: lalu f.write(...).',
          'Buka lagi dengan mode "r", baca dengan f.read() ke variabel isi.',
          'Tampilkan isi dengan print(isi); jalankan dan lihat filenya muncul di folder yang sama.',
        ],
        expect: 'Belajar Python\nBikin proyek kecil',
        extra:
          'ganti mode "w" jadi "a" lalu jalankan ulang; lihat bahwa baris lama tidak hilang melainkan ditambah.',
      },
    ],
    cautions: [
      'Mode "w" menghapus isi lama file dan menggantinya; pakai "a" (append) kalau mau menambah baris.',
      'Membaca file yang belum ada dengan mode "r" bikin FileNotFoundError; cek dulu filenya ada atau bungkus dengan try.',
    ],
  },

  '7.3': {
    summary:
      'try dan except membuat program tetap jalan walau ada error. Blok try dicoba dulu; kalau gagal, blok except yang menggantikannya.',
    keywords: ['try', 'except', 'finally', 'error', 'valueerror'],
    parts: [
      {
        part: 'try:',
        role: 'Blok yang dicoba dijalankan; kalau aman, except dilewati.',
      },
      {
        part: 'except ValueError:',
        role: 'Jalan hanya kalau jenis error-nya ValueError (misal teks bukan angka).',
      },
      {
        part: 'finally:',
        role: 'Selalu jalan terakhir, mau terjadi error atau tidak.',
      },
    ],
    examples: [
      {
        title: 'Menangkap error saat teks bukan angka.',
        codeLines: [
          {
            code: 'try:',
            note: 'Mulai blok yang dicoba; barisnya diakhiri titik dua.',
          },
          {
            code: '    angka = int("sepuluh")',
            note: 'Ini gagal karena "sepuluh" bukan angka, jadi error ValueError.',
          },
          {
            code: 'except ValueError:',
            note: 'Menangkap error ValueError supaya program tidak berhenti.',
          },
          {
            code: '    print("Itu bukan angka")',
            note: 'Baris ini yang tampil sebagai pengganti error tadi.',
          },
          {
            code: 'finally:',
            note: 'Blok ini selalu dijalankan, error atau tidak.',
          },
          {
            code: '    print("Selesai")',
            note: 'Tampil paling akhir.',
          },
        ],
        output: 'Itu bukan angka\nSelesai',
      },
    ],
    practice: [
      {
        title: 'Tanya angka dengan try',
        goal: 'Bikin program yang meminta angka, lalu tetap jalan walau pengguna mengetik huruf.',
        steps: [
          'Buat file baru bernama aman_angka.py.',
          'Di dalam try:, tulis angka = int(input("Angka: ")) lalu print("Angkanya:", angka).',
          'Tambah except ValueError: dengan print("Itu bukan angka").',
          'Jalankan, coba ketik 5 lalu ulangi dan ketik abc.',
        ],
        expect: 'Angka: 5\nAngkanya: 5',
        extra:
          'tambah finally: dengan print("Program selesai"); lalu coba ketik abc dan lihat dua baris yang muncul.',
      },
    ],
    cautions: [
      'Jangan menangkap semua error dengan except: kosong; minimal sebut jenis errornya supaya kesalahanmu tidak tersembunyi.',
      'Blok try harus punya except (boleh ditemani finally); menulis try saja bikin SyntaxError.',
    ],
  },

  '7.4': {
    summary:
      'Modul adalah kumpulan fungsi siap pakai yang bisa diambil dengan perintah import. Python sudah punya banyak modul bawaan, misal math dan random.',
    keywords: ['import', 'math', 'random', 'pip', 'modul', 'library'],
    parts: [
      {
        part: 'import math',
        role: 'Mengambil modul math supaya fungsi matematikanya bisa dipakai.',
      },
      {
        part: 'math.sqrt(16)',
        role: 'Memanggil fungsi akar kuadrat dari modul math; hasilnya 4.0.',
      },
      {
        part: 'from math import sqrt',
        role: 'Mengambil satu fungsi saja supaya bisa dipanggil tanpa "math.".',
      },
      {
        part: 'pip install nama_modul',
        role: 'Perintah di terminal untuk memasang modul tambahan dari internet.',
      },
    ],
    examples: [
      {
        title: 'Memakai modul bawaan math untuk akar kuadrat dan pembulatan.',
        codeLines: [
          {
            code: 'import math',
            note: 'Ambil modul math; ditaruh di baris paling atas.',
          },
          {
            code: 'print(math.sqrt(16))',
            note: 'Akar kuadrat 16, hasilnya 4.0.',
          },
          {
            code: 'print(math.floor(3.7))',
            note: 'Bulatkan ke bawah, hasilnya 3.',
          },
          {
            code: 'from math import ceil',
            note: 'Ambil satu fungsi saja, yaitu ceil (bulat ke atas).',
          },
          {
            code: 'print(ceil(3.2))',
            note: 'Dipakai tanpa "math."; hasilnya 4.',
          },
        ],
        output: '4.0\n3\n4',
      },
    ],
    practice: [
      {
        title: 'Hitung dengan modul math',
        goal: 'Bikin program yang menghitung akar kuadrat dan pembulatan memakai modul math.',
        steps: [
          'Buat file baru bernama pakai_math.py.',
          'Tulis import math di baris pertama.',
          'Tampilkan math.sqrt(25) dan math.floor(4.9) di dua baris.',
          'Jalankan dan cocokkan hasilnya.',
        ],
        expect: '5.0\n4',
        extra:
          'coba import random lalu print(random.randint(1, 6)); jalankan beberapa kali dan lihat angkanya berubah.',
      },
    ],
    cautions: [
      'Lupa import bikin NameError; modul math, random, dan sejenisnya harus diimpor dulu.',
      'Nama modul yang mau dipasang lewat pip harus ditulis di terminal, bukan di dalam file .py.',
    ],
  },
}

/** Bagian 7: Teks, File & Error. */
export const section: SectionModule = {
  id: 7,
  title: 'Teks, File & Error',
  summary: 'Mengolah tulisan, menyimpan ke file, dan menangani error agar program tidak berhenti.',
  lessons: [
    {
      id: '7.1',
      slug: '7-1-mengolah-teks-str',
      title: 'Mengolah Teks str',
      keywords: ['string', 'upper', 'split', 'join', 'strip'],
    },
    {
      id: '7.2',
      slug: '7-2-baca-tulis-file',
      title: 'Membaca & Menulis File',
      keywords: ['file', 'open', 'with'],
    },
    {
      id: '7.3',
      slug: '7-3-try-except',
      title: 'Menangani Error',
      keywords: ['try', 'except', 'finally'],
    },
    {
      id: '7.4',
      slug: '7-4-modul-dan-import',
      title: 'Memakai Modul & Library',
      keywords: ['import', 'math', 'random', 'pip'],
    },
  ],
  content,
}
