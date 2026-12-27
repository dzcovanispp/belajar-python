import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 6: Menyimpan Banyak Data Sekaligus.
 * Alur tiap materi: inti singkat -> bedah bagian kode -> contoh lengkap -> tugas praktik.
 */
const content: Record<string, LessonContent> = {
  '6.1': {
    summary:
      'list adalah daftar yang bisa diubah isinya, ditulis diantara tanda kurung siku. Tiap isi punya nomor urut (index) yang dimulai dari 0.',
    keywords: ['list', 'index', 'daftar'],
    parts: [
      {
        part: 'buah = ["apel", "jeruk", "mangga"]',
        role: 'Membuat list berisi tiga teks, ditulis di dalam kurung siku.',
      },
      {
        part: 'buah[0]',
        role: 'Mengambil isi list berdasarkan index; isi pertama selalu bernomor 0.',
      },
      {
        part: 'buah[-1]',
        role: 'Index negatif mengambil dari belakang; -1 berarti isi paling akhir.',
      },
      {
        part: 'len(buah)',
        role: 'Menghitung jumlah isi list.',
      },
    ],
    examples: [
      {
        title: 'Mengambil isi list berdasarkan urutannya.',
        codeLines: [
          {
            code: 'buah = ["apel", "jeruk", "mangga"]',
            note: 'Buat list tiga teks; ingat, urutannya mulai dari 0.',
          },
          {
            code: 'print(buah[0])',
            note: 'Ambil isi index 0, yaitu apel.',
          },
          {
            code: 'print(buah[1])',
            note: 'Ambil isi index 1, yaitu jeruk.',
          },
          {
            code: 'print(buah[-1])',
            note: 'Ambil isi paling akhir, yaitu mangga.',
          },
          {
            code: 'print(len(buah))',
            note: 'Tampilkan jumlah isi list, yaitu 3.',
          },
        ],
        output: 'apel\njeruk\nmangga\n3',
      },
    ],
    practice: [
      {
        title: 'Daftar tiga minuman',
        goal: 'Bikin list berisi tiga minuman lalu tampilkan isi pertama, terakhir, dan jumlahnya.',
        steps: [
          'Buat file baru bernama minuman.py.',
          'Buat list minuman = ["teh", "kopi", "susu"].',
          'Tampilkan minuman[0], minuman[-1], dan len(minuman) di tiga baris.',
          'Jalankan dan cocokkan ketiga barisnya.',
        ],
        expect: 'teh\nsusu\n3',
        extra:
          'coba tampilkan minuman[3] lalu lihat pesan error yang muncul.',
      },
    ],
    cautions: [
      'Nomor index list dimulai dari 0, jadi isi terakhir ada di index len(list) - 1.',
      'Mengambil index yang tidak ada, misal minuman[3] untuk list 3 isi, bikin IndexError.',
    ],
  },

  '6.2': {
    summary:
      'Isi list bisa ditambah, dihapus, dan diurutkan. Potongan [awal:akhir] mengambil beberapa isi sekaligus tanpa mengubah list aslinya.',
    keywords: ['append', 'sort', 'slice', 'remove', 'pop'],
    parts: [
      {
        part: 'buah.append("pisang")',
        role: 'Menambah satu isi baru ke paling akhir list.',
      },
      {
        part: 'buah.remove("jeruk")',
        role: 'Menghapus isi pertama yang cocok dengan teks itu.',
      },
      {
        part: 'buah.sort()',
        role: 'Mengurutkan isi list dari kecil ke besar; teks urut A ke Z.',
      },
      {
        part: 'buah[0:2]',
        role: 'Potongan dari index 0 sampai sebelum index 2, yaitu isi index 0 dan 1.',
      },
    ],
    examples: [
      {
        title: 'Menambah, mengurutkan, dan memotong list.',
        codeLines: [
          {
            code: 'buah = ["jeruk", "apel"]',
            note: 'List awal berisi dua teks.',
          },
          {
            code: 'buah.append("mangga")',
            note: 'Tambah "mangga" ke paling akhir; list jadi tiga isi.',
          },
          {
            code: 'print(buah)',
            note: 'Tampilkan list: ["jeruk", "apel", "mangga"].',
          },
          {
            code: 'buah.sort()',
            note: 'Urutkan list dari A ke Z.',
          },
          {
            code: 'print(buah)',
            note: 'Urutannya jadi ["apel", "jeruk", "mangga"].',
          },
          {
            code: 'print(buah[0:2])',
            note: 'Potongan index 0 sampai sebelum 2: ["apel", "jeruk"].',
          },
          {
            code: 'buah.remove("jeruk")',
            note: 'Hapus isi "jeruk" dari list.',
          },
          {
            code: 'print(buah)',
            note: 'Sisanya tinggal ["apel", "mangga"].',
          },
        ],
        output:
          "['jeruk', 'apel', 'mangga']\n['apel', 'jeruk', 'mangga']\n['apel', 'jeruk']\n['apel', 'mangga']",
      },
    ],
    practice: [
      {
        title: 'Kelola daftar belanja',
        goal: 'Bikin program yang menambah, mengurutkan, dan memotong daftar belanja.',
        steps: [
          'Buat file baru bernama belanja.py.',
          'Buat list belanja = ["beras", "gula"].',
          'Tambah "telur" dengan belanja.append("telur"), lalu panggil belanja.sort().',
          'Tampilkan seluruh list dan belanja[0:2] di baris terpisah.',
        ],
        expect: "['beras', 'gula', 'telur']\n['beras', 'gula']",
        extra:
          'hapus "gula" dengan belanja.remove("gula"), lalu tampilkan list akhirnya.',
      },
    ],
    cautions: [
      'remove() menghapus isi yang cocok, bukan berdasarkan index; kalau isinya tidak ada, muncul ValueError.',
      'Potongan [0:2] berhenti sebelum index 2; jadi yang diambil cuma index 0 dan 1.',
    ],
  },

  '6.3': {
    summary:
      'tuple adalah daftar yang isinya tidak boleh diubah setelah dibuat. set adalah kumpulan data unik yang tidak peduli urutan.',
    keywords: ['tuple', 'set', 'unik'],
    parts: [
      {
        part: 'koordinat = (4, 5)',
        role: 'Tuple ditulis dengan kurung biasa; isinya tetap, tidak bisa diganti.',
      },
      {
        part: 'koordinat[0]',
        role: 'Cara mengambil isi tuple sama seperti list, pakai index.',
      },
      {
        part: 'unik = {1, 2, 2, 3}',
        role: 'Set ditulis dengan kurung kurawal; angka 2 yang dobel otomatis jadi satu.',
      },
      {
        part: 'len(unik)',
        role: 'Menghitung jumlah isi unik di dalam set.',
      },
    ],
    examples: [
      {
        title: 'Memakai tuple dan set dalam satu program.',
        codeLines: [
          {
            code: 'koordinat = (4, 5)',
            note: 'Buat tuple berisi angka 4 dan 5.',
          },
          {
            code: 'print(koordinat[0])',
            note: 'Ambil isi pertama tuple, yaitu 4.',
          },
          {
            code: 'unik = {1, 2, 2, 3}',
            note: 'Buat set; angka 2 yang dobel disimpan sekali saja.',
          },
          {
            code: 'print(unik)',
            note: 'Tampilkan isi set; urutannya bisa berbeda tiap kali program jalan.',
          },
          {
            code: 'print(len(unik))',
            note: 'Jumlah isi uniknya ada 3.',
          },
        ],
        output: '4\n{1, 2, 3}\n3',
      },
    ],
    practice: [
      {
        title: 'Hitungan unik dari data dobel',
        goal: 'Bikin set dari data yang berisi angka dobel lalu hitung jumlah uniknya.',
        steps: [
          'Buat file baru bernama unik.py.',
          'Buat data = {5, 5, 7, 9, 9}.',
          'Tampilkan len(data) untuk melihat jumlah uniknya.',
          'Jalankan dan cocokkan angkanya.',
        ],
        expect: '3',
        extra:
          'buat tuple warna = ("merah", "hijau"), tampilkan warna[1], lalu coba ganti isinya dengan warna[1] = "biru" dan baca pesan errornya.',
      },
    ],
    cautions: [
      'Mengisi ulang isi tuple, misal koordinat[0] = 9, bikin TypeError karena tuple tidak bisa diubah.',
      'Urutan set tidak dijamin; jangan mengandalkan index seperti list. Untuk mengubah set jadi list, pakai list(unik).',
    ],
  },

  '6.4': {
    summary:
      'dict menyimpan data berpasangan kunci dan nilai dalam kurung kurawal. Kuncinya dipakai untuk mengambil nilainya, bukan nomor index.',
    keywords: ['dict', 'kunci', 'nilai', 'dictionary'],
    parts: [
      {
        part: 'siswa = {"Budi": 80, "Ani": 90}',
        role: 'Dict dengan kunci nama dan nilai angka, dipisah titik dua.',
      },
      {
        part: 'siswa["Budi"]',
        role: 'Mengambil nilai berdasarkan kuncinya, hasilnya 80.',
      },
      {
        part: 'siswa["Cici"] = 75',
        role: 'Menambah pasangan baru atau mengganti nilai kunci yang sudah ada.',
      },
      {
        part: 'siswa.get("Dodi", 0)',
        role: 'Ambil nilai dengan aman; kalau kuncinya tidak ada, pakai nilai cadangan 0.',
      },
    ],
    examples: [
      {
        title: 'Menyimpan dan mengambil nilai siswa memakai dict.',
        codeLines: [
          {
            code: 'siswa = {"Budi": 80, "Ani": 90}',
            note: 'Buat dict dengan dua pasangan kunci dan nilai.',
          },
          {
            code: 'print(siswa["Budi"])',
            note: 'Ambil nilai dengan kunci "Budi", hasilnya 80.',
          },
          {
            code: 'siswa["Cici"] = 75',
            note: 'Tambah pasangan baru: kunci "Cici" bernilai 75.',
          },
          {
            code: 'print(siswa)',
            note: 'Tampilkan seluruh dict beserta pasangannya.',
          },
          {
            code: 'print(siswa.get("Dodi", 0))',
            note: 'Kunci "Dodi" tidak ada, jadi yang dipakai nilai cadangan 0.',
          },
        ],
        output: "80\n{'Budi': 80, 'Ani': 90, 'Cici': 75}\n0",
      },
    ],
    practice: [
      {
        title: 'Buku nilai mini',
        goal: 'Bikin dict berisi nilai dua siswa, tambah satu siswa lagi, lalu tampilkan isinya.',
        steps: [
          'Buat file baru bernama buku_nilai.py.',
          'Buat siswa = {"Budi": 80, "Ani": 90}.',
          'Tambah siswa["Cici"] = 75 lalu tampilkan siswa["Budi"] dan siswa["Cici"].',
          'Tampilkan siswa.get("Dodi", 0) di baris terakhir.',
        ],
        expect: '80\n75\n0',
        extra:
          'ganti nilai Ani jadi 95 dengan siswa["Ani"] = 95, lalu tampilkan seluruh dict.',
      },
    ],
    cautions: [
      'Mengambil kunci yang tidak ada dengan siswa["Dodi"] bikin KeyError; pakai .get() kalau kuncinya belum tentu ada.',
      'Kunci dict harus unik; menulis kunci yang sama dua kali membuat yang terakhir menimpa yang pertama.',
    ],
  },

  '6.5': {
    summary:
      'List comprehension membuat list baru dalam satu baris. Isinya menulis for di dalam kurung siku, jadi bisa menggantikan loop panjang.',
    keywords: ['comprehension', 'list', 'satu baris'],
    parts: [
      {
        part: '[x * 2 for x in range(4)]',
        role: 'Ambil tiap x dari range(4), kalikan 2, lalu kumpulkan hasilnya jadi list.',
      },
      {
        part: 'for x in range(4)',
        role: 'Loop yang sama seperti for biasa, tapi ditulis di dalam kurung.',
      },
      {
        part: 'if x % 2 == 0',
        role: 'Saringan tambahan: hanya x yang syaratnya benar yang masuk ke list.',
      },
    ],
    examples: [
      {
        title: 'Membuat list angka kuadrat lalu menyaring yang genap.',
        codeLines: [
          {
            code: 'kuadrat = [x * x for x in range(5)]',
            note: 'Ubah tiap x jadi x * x; hasilnya [0, 1, 4, 9, 16].',
          },
          {
            code: 'print(kuadrat)',
            note: 'Tampilkan list hasilnya.',
          },
          {
            code: 'genap = [x for x in range(6) if x % 2 == 0]',
            note: 'Ambil hanya x yang syaratnya benar; hasilnya [0, 2, 4].',
          },
          {
            code: 'print(genap)',
            note: 'Tampilkan list genap saja.',
          },
          {
            code: 'besar = [x for x in [3, 8, 1, 9] if x > 5]',
            note: 'Saring list yang sudah ada; hasilnya [8, 9].',
          },
          {
            code: 'print(besar)',
            note: 'Tampilkan list hasil saringan.',
          },
        ],
        output: '[0, 1, 4, 9, 16]\n[0, 2, 4]\n[8, 9]',
      },
    ],
    practice: [
      {
        title: 'List angka tiga kali lipat',
        goal: 'Bikin list baru berisi tiga kali lipat tiap angka dari 1 sampai 4 memakai comprehension.',
        steps: [
          'Buat file baru bernama lipat.py.',
          'Tulis lipat = [x * 3 for x in range(1, 5)].',
          'Tampilkan lipat dengan print().',
          'Jalankan dan cocokkan isinya.',
        ],
        expect: '[3, 6, 9, 12]',
        extra:
          'tambah saringan: buat list berisi x * 3 hanya untuk x yang genap dari range(1, 5), lalu tampilkan hasilnya.',
      },
    ],
    cautions: [
      'List comprehension selalu menghasilkan list baru; kurung siku wajib, kalau pakai kurung biasa hasilnya generator yang belum berupa list.',
      'Jangan membuat comprehension yang terlalu panjang; kalau ada banyak if, lebih rapi memakai for biasa.',
    ],
  },
}

/** Bagian 6: Menyimpan Banyak Data Sekaligus. */
export const section: SectionModule = {
  id: 6,
  title: 'Menyimpan Banyak Data Sekaligus',
  summary: 'Menyimpan daftar data tanpa membuat banyak variabel.',
  lessons: [
    {
      id: '6.1',
      slug: '6-1-list-dasar',
      title: 'list Dasar',
      keywords: ['list', 'index'],
    },
    {
      id: '6.2',
      slug: '6-2-mengolah-list',
      title: 'Mengolah list',
      keywords: ['append', 'sort', 'slice'],
    },
    {
      id: '6.3',
      slug: '6-3-tuple-dan-set',
      title: 'tuple dan set',
      keywords: ['tuple', 'set'],
    },
    {
      id: '6.4',
      slug: '6-4-dict',
      title: 'dict',
      keywords: ['dict', 'kunci', 'nilai'],
    },
    {
      id: '6.5',
      slug: '6-5-list-comprehension',
      title: 'List Comprehension',
      keywords: ['comprehension'],
    },
  ],
  content,
}
